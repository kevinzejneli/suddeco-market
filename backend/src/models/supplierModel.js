// models/Supplier.js
const { DataTypes } = require('sequelize');
const {sequelize} = require('../config/database');
// const bcrypt = require('bcrypt'); // uncomment if using hashing
const bcrypt = require("bcrypt");


const Supplier = sequelize.define('Supplier', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    validate: {
      isEmail: true,
    },
  },
  phone: {
    type: DataTypes.STRING,
  },
  website: {
    type: DataTypes.STRING,
    validate: {
      isUrl: true,
    },
  },
  address: {
    type: DataTypes.STRING,
  },
  city: {
    type: DataTypes.STRING,
  },
  postcode: {
    type: DataTypes.STRING,
  },
  country: {
    type: DataTypes.STRING,
    defaultValue: 'UK',
  },
  description: {
    type: DataTypes.TEXT,
  },
  specialties: {
    type: DataTypes.STRING,
  },
  leadTime: {
    type: DataTypes.STRING,
  },
  minOrder: {
    type: DataTypes.STRING,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: 'suppliers',
  timestamps: true,
  defaultScope: {
    attributes: { exclude: ['password'] },
  },
  // Uncomment this to hash passwords before saving
//   hooks: {
//     beforeCreate: async (supplier) => {
//       supplier.password = await bcrypt.hash(supplier.password, 10);
//     },
//     beforeUpdate: async (supplier) => {
//       if (supplier.changed('password')) {
//         supplier.password = await bcrypt.hash(supplier.password, 10);
//       }
//     }
//   },
  
});

module.exports = Supplier;
