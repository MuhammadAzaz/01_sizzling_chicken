'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id:              { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true, allowNull: false },
      email:           { type: Sequelize.STRING(255), allowNull: false, unique: true },
      phone:           { type: Sequelize.STRING(32), allowNull: true },
      password_hash:   { type: Sequelize.STRING(255), allowNull: true }, // allow null for social sign-in later if needed
      full_name:       { type: Sequelize.STRING(255), allowNull: true },

      // NEW: role column
      role:            { type: Sequelize.ENUM('customer','admin','driver','owner'), allowNull: false, defaultValue: 'customer' },

      is_admin:        { type: Sequelize.TINYINT, allowNull: false, defaultValue: 0 },
      is_active:       { type: Sequelize.TINYINT, allowNull: false, defaultValue: 1 },
      created_at:      { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
      updated_at:      { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP') },
      deleted_at:      { type: Sequelize.DATE, allowNull: true },
    });

    await queryInterface.addIndex('users', ['is_active'], { name: 'idx_users_active' });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('users');
    // Safe for Postgres; MySQL will ignore
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_users_role";').catch(() => {});
  },
};
