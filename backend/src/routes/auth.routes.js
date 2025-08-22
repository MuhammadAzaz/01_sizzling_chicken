const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Op, fn, col } = require('sequelize');
const { User } = require('../models');
const { requireAuth } = require('../middleware/requireAuth');

const router = express.Router();

/* -------------------- helpers -------------------- */
function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function validateRegisterBody(req, res, next) {
  const { email, password, fullName, phone } = req.body || {};
  const e = normalizeEmail(email);
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  if (!okEmail) return res.status(400).json({ message: 'Valid email is required' });
  if (typeof password !== 'string' || password.length < 6)
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  if (fullName && typeof fullName !== 'string')
    return res.status(400).json({ message: 'fullName must be a string' });
  if (phone && typeof phone !== 'string')
    return res.status(400).json({ message: 'phone must be a string' });
  req.body.email = e; // enforce lowercase
  next();
}

function validateLoginBody(req, res, next) {
  const { email, password } = req.body || {};
  const e = normalizeEmail(email);
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  if (!okEmail) return res.status(400).json({ message: 'Valid email is required' });
  if (typeof password !== 'string' || password.length < 6)
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  req.body.email = e;
  next();
}

/* -------------------- routes -------------------- */

// POST /api/auth/register
router.post('/register', validateRegisterBody, async (req, res) => {
  try {
    const { email, password, fullName, phone } = req.body;

    // check duplicate (DB collation is usually case-insensitive, but we normalized anyway)
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ message: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      phone: phone || null,
      fullName: fullName || null,
      passwordHash,
      role: 'customers',  // do not allow client to set role
      isAdmin: false,
      isActive: true
    });

    // create token
    const token = jwt.sign(
      { sub: user.id, role: user.role, is_admin: user.isAdmin },
      process.env.JWT_SECRET || 'dev',
      { expiresIn: '7d' }
    );

    // return safe user
    const safe = {
      id: user.id,
      email: user.email,
      role: user.role,
      isAdmin: user.isAdmin,
      isActive: user.isActive,
      fullName: user.fullName,
      phone: user.phone,
      created_at: user.created_at,
      updated_at: user.updated_at
    };

    return res.status(201).json({ token, user: safe });
  } catch (err) {
    // unique constraint safety
    if (err?.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Email already registered' });
    }
    console.error('Register error:', err);
    return res.status(500).json({ message: 'Internal error' });
  }
});

// POST /api/auth/login
router.post('/login', validateLoginBody, async (req, res) => {
  const { email, password } = req.body;

  // explicitly include passwordHash (hidden by default scope)
  const user = await User.findOne({
    where: { email },
    attributes: ['id', 'email', 'role', 'isAdmin', 'isActive', 'passwordHash']
  });

  if (!user || !user.isActive) return res.status(401).json({ message: 'Invalid credentials' });
  if (!user.passwordHash) return res.status(401).json({ message: 'Password not set' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign(
    { sub: user.id, role: user.role, is_admin: user.isAdmin },
    process.env.JWT_SECRET || 'dev',
    { expiresIn: '7d' }
  );

  return res.json({ token });
});

// GET /api/auth/me (protected)
router.get('/me', requireAuth, async (req, res) => {
  const user = await User.findByPk(req.userId, {
    attributes: ['id','email','role','isAdmin','isActive','fullName','phone','created_at','updated_at']
  });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ user });
});

module.exports = router;
