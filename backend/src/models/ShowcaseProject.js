const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ShowcaseProject = sequelize.define('ShowcaseProject', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  professional_email: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  project_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  display_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'showcase_projects'
});

module.exports = ShowcaseProject;
