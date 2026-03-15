const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db');

const Category = sequelize.define('Category', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  slug: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  description: {
    type: DataTypes.STRING,
    defaultValue: ""
  },
  image: {
    type: DataTypes.STRING,
    defaultValue: "https://i.imgur.com/ZANVnHE.jpeg"
  },
  isDeleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
});

module.exports = Category;
