'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  async up (queryInterface) {
    const passwordHash = await bcrypt.hash('admin123', 10);
    await queryInterface.bulkInsert('users', [{
      email: 'admin@example.com',
      phone: null,
      password_hash: passwordHash,
      full_name: 'Admin User',
      role: 'admin',
      is_admin: 1,       // keep for backwards-compat with your schema
      is_active: 1,
      created_at: new Date(),
      updated_at: new Date(),
      deleted_at: null
    }], {});
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('users', { email: 'admin@example.com' }, {});
  }
};
