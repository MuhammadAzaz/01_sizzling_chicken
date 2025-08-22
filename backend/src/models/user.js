'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(_models) {}
  }

  User.init(
    {
      // Map camelCase props to snake_case columns
      email:        { type: DataTypes.STRING(255), allowNull: false, unique: true },
      phone:        { type: DataTypes.STRING(32), allowNull: true },

      passwordHash: { type: DataTypes.STRING(255), allowNull: true, field: 'password_hash' },
      fullName:     { type: DataTypes.STRING(255), allowNull: true, field: 'full_name' },

      role:         { type: DataTypes.ENUM('customers','admin','driver','owner'), allowNull: false, defaultValue: 'customers' },

      isAdmin:      { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_admin' },
      isActive:     { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: 'is_active' },

      //lastLoginAt:  { type: DataTypes.DATE, allowNull: true, field: 'last_login_at' }, // optional if you add later
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'users',
      timestamps: true,
      underscored: true,              // created_at / updated_at
      paranoid: true,                 // enables deleted_at
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      deletedAt: 'deleted_at',
      defaultScope: {
        attributes: { exclude: ['passwordHash'] }, // hide hash by default
      },
    }
  );

  return User;
};
