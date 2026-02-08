const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Update the path if needed
const MaterialObj = require('./materialModel');
const Orders = require("./orderModel");

const OrderItems = sequelize.define(
  "OrderItems",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Orders,
        key: "id",
      },
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    price: {
      type: DataTypes.DECIMAL(10, 4),
      allowNull: true,
    },
    note: {
      type: DataTypes.TEXT("long"),
      allowNull: true,
    },
  },
  {
    tableName: "order_items",
    timestamps: true,
  }
);

// Relationships
MaterialObj.hasMany(OrderItems, {
  foreignKey: "productId",
  as: "orderItems",
  constraints: false,
});
OrderItems.belongsTo(MaterialObj, {
  foreignKey: "productId",
  as: "product",
  constraints: false,
});

Orders.hasMany(OrderItems, {
  foreignKey: "orderId",
  as: "orderItems",
});
OrderItems.belongsTo(Orders, {
  foreignKey: "orderId",
  as: "order",
});

module.exports = OrderItems;
