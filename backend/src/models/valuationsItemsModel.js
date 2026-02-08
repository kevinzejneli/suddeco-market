const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Update the path to your Sequelize instance
const Elements = require('./elementsModel');
const Valuations = require("./valuationsModel");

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
        key: "elementId",
      },
    },
    valuationsId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Valuations,
        key: "id",
      },
    },
    quantity: {
      type: DataTypes.DECIMAL(10, 4),
      allowNull: false,
    },
    amount: {
      type: DataTypes.DECIMAL(10, 4),
      allowNull: true,
    },
    type: {
      type: DataTypes.ENUM("material", "labour"),
      allowNull: false,
      defaultValue: "material",
    },
    description: {
      type: DataTypes.TEXT("long"),
      allowNull: true,
    },
    
  },
  {
    tableName: "valuations_items",
    timestamps: true,
  }
);
// Relationships
Elements.hasMany(ValuationsItems, {
  foreignKey: "elementId",
  as: "valuationsItems",
});
ValuationsItems.belongsTo(Elements, { foreignKey: "elementId", as: "element" });
Valuations.hasMany(ValuationsItems, {
  foreignKey: "valuationsId",
  as: "valuationsItems",
});
ValuationsItems.belongsTo(Valuations, {
  foreignKey: "valuationsId",
  as: "valuation",
});
module.exports = ValuationsItems;
