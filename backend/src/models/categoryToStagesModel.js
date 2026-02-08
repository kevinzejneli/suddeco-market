const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const Stage = require('./stageModel');

const CategoryToStage = sequelize.define(
  "CategoryToStage",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    stage: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "category_to_stages",
    timestamps: true,
  }
);

module.exports = CategoryToStage;
