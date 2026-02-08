const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Update the path to your Sequelize instance
const Elements = require('./elementsModel');

const ValuationsItems = sequelize.define(
  "ValuationsItems",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    elementId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Elements,
        key: "id",
      },
    },
    labourCost: {
      type: DataTypes.DECIMAL(10, 4),
      allowNull: true,
    },
    materialCost: {
      type: DataTypes.DECIMAL(10, 4),
      allowNull: true,
    },
  },
  {
    tableName: "valuations_items",
    timestamps: true,
  }
);
// Relationships
Project.hasMany(ValuationsItems, {
  foreignKey: "projectId",
  as: "valuationsItems",
});
ValuationsItems.belongsTo(Project, { foreignKey: "projectId", as: "project" });
module.exports = ValuationsItems;
