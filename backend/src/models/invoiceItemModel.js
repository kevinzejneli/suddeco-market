const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Update the path to your Sequelize instance
const Elements = require('./elementsModel');
const Invoice = require("./invoiceModel");
const ValuationsItems = require("./valuationsItemsModel");

const InvoiceItems = sequelize.define(
  "InvoiceItems",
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
    invoiceId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Invoice,
        key: "id",
      },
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
      allowNull:true,
    },
    valuationItemReference: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: ValuationsItems,
        key: "id",
      },
    },
  },
  {
    tableName: "invoice_items",
    timestamps: true,
  }
);
// Relationships
Invoice.hasMany(InvoiceItems, { foreignKey: "invoiceId" });
InvoiceItems.belongsTo(Invoice, { foreignKey: "invoiceId" });
Elements.hasMany(InvoiceItems, { foreignKey: "elementId" });
InvoiceItems.belongsTo(Elements, { foreignKey: "elementId" });
ValuationsItems.hasMany(InvoiceItems, { foreignKey: "valuationItemReference" });
InvoiceItems.belongsTo(ValuationsItems, { foreignKey: "valuationItemReference" });

module.exports = InvoiceItems;
