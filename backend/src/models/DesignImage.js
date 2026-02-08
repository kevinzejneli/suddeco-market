const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DesignImage = sequelize.define('DesignImage', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  image_url: {
    type: DataTypes.STRING(500),
    allowNull: false
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  style: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  budget_range: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  size: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  primary_color: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  location: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  professional_id: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'professionals',
      key: 'id'
    }
  },
  professional_email: {
    type: DataTypes.STRING(255),
    allowNull: true
  }
}, {
  tableName: 'design_images'
});

module.exports = DesignImage;
