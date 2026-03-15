const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('NNPTUD_C3', 'KhanhLinh', '123456789', {
  host: 'localhost',
  dialect: 'postgres',
  logging: false, // Set to true to see SQL queries
  define: {
    timestamps: true,
  }
});

module.exports = sequelize;
