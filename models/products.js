const { DataTypes, Op } = require('sequelize');
const sequelize = require('../utils/db');
const Category = require('./categories');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  slug: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  price: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
    validate: { min: 0 }
  },
  description: {
    type: DataTypes.STRING,
    defaultValue: ""
  },
  images: {
    type: DataTypes.JSON,
    defaultValue: ["https://i.imgur.com/ZANVnHE.jpeg"]
  },
  isDeleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  hooks: {
    beforeSave: async (product) => {
      // Slug auto-increment hook if it's new or modified
      if (product.changed('slug') || product.isNewRecord) {
        let count = await Product.count({
          where: {
            slug: { [Op.like]: `${product.slug}%` }
          }
        });
        if (count > 0) {
          product.slug = `${product.slug}-${count}`;
        }
      }
    }
  }
});

Product.belongsTo(Category, { foreignKey: 'category', as: 'CategoryItem' });

module.exports = Product;
