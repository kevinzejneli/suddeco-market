const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // adjust path as needed

const SubscriptionType = sequelize.define(
  "SubscriptionType",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.ENUM("pay_as_you_go", "professional", "enterprise", "professional_yearly", "enterprise_yearly"),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
    },
    freeCredits: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    freeTrialDays: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    price: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    features: {
      type: DataTypes.TEXT,
      defaultValue: "{}",
    },
    interval: {
      type: DataTypes.ENUM("per_m2", "day", "week", "month", "year"),
      allowNull: false,
      defaultValue: "month",
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    allowDiscount: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    discount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    tableName: "subscription_types",
    timestamps: false,
  }
);

module.exports = SubscriptionType;
