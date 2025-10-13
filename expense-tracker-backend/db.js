const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('expense_db', 'postgres', '1234', {
  host: 'localhost',
  dialect: 'postgres',
  port: 5433,
  logging: false,
});

module.exports = sequelize;
