const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const User = require('./User')

const MaterialObj = sequelize.define('Material', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
  },
  materialId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  material: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  cost: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
  },
  margin: {
    type: DataTypes.DECIMAL(4, 2),
    allowNull: true,
    defaultValue: 0.00,
  },
  unitId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  unit: {
    type: DataTypes.STRING(50),
    allowNull: true,
    defaultValue: '-',
  },
  rate: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    defaultValue: 0.00,
  },
  customerEmail: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: '-',
    references: {
      model: User,
      key: 'email',
    }
  },
  area: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: '-',
  },

  // ✅ Added missing columns from products table

  supplier: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  sku: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    defaultValue: 0.00,
  },
  category1: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  category2: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  category3: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  category4: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  category5: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  photo_url: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  photo_url2: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  product_url: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  time_per_unit: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  labour_type: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: '-',
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: true,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    defaultValue: DataTypes.NOW,
  },

}, {
  tableName: 'materials',
  
});

// Sync the model with the database
MaterialObj.belongsTo(User, { foreignKey: 'customerEmail', targetKey: 'email' });
User.hasMany(MaterialObj, { foreignKey: 'customerEmail', sourceKey: 'email' });





module.exports = MaterialObj;

