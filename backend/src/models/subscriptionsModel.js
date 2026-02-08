const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Adjust the path as necessary
const User = require('./User'); // Adjust the path as necessary
const SubscriptionType = require("./subscriptionTypeModel");

const Subscription = sequelize.define(
  "Subscription",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    subscriptionType: {
      type: DataTypes.INTEGER,
      references: {
        model: SubscriptionType,
        key: "id",
      },
    },
    stripeSubscriptionId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    stripeCustomerId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM(
        "active",
        "inactive",
        "canceled",
        "past_due",
        "unpaid"
      ),
      defaultValue: "active",
      allowNull: false,
    },
    currentPeriodStart: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    currentPeriodEnd: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: User,
        key: "email",
      },
    },
    invoice: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "subscriptions",
    timestamps: true,
  }
);

Subscription.belongsTo(User, { foreignKey: "email", targetKey: "email" });
User.hasMany(Subscription, { foreignKey: "email", sourceKey: "email" });

Subscription.belongsTo(SubscriptionType, {
  foreignKey: "subscriptionType",
  targetKey: "id",
});
SubscriptionType.hasMany(Subscription, {
  foreignKey: "subscriptionType",
  sourceKey: "id",
});
module.exports = Subscription;
