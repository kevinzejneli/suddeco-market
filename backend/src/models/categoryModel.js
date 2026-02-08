const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Adjust the path as necessary

const Category = sequelize.define(
  "Category",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    level: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
  },
  {
    tableName: "categories",
    timestamps: false,
  }
);

module.exports = Category;
