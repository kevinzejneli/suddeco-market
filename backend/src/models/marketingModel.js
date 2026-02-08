const { DataTypes } = require("sequelize");
const {sequelize} = require('../config/database');
const User = require('./User');
const SubscriptionType = require("./subscriptionTypeModel");
const { toDefaultValue } = require("sequelize/lib/utils");

const MarketingPlan = sequelize.define(
  "MarketingPlan",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
      description: DataTypes.TEXT,
    subTypeId: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
        references: {
            model: SubscriptionType,
            key: "id",
        },
      },
    user: {
        type: DataTypes.STRING,
        references: {
            model: User,
            key: "email",
        },
    }
    // Add more fields as needed
  },
  {
    tableName: "marketing_plans",
  }
);

// Associations
MarketingPlan.belongsTo(User, { foreignKey: "user", targetKey: "email" });
MarketingPlan.belongsTo(SubscriptionType, { foreignKey: "subTypeId" });
User.hasMany(MarketingPlan, { foreignKey: "user", sourceKey: "email" });
SubscriptionType.hasMany(MarketingPlan, { foreignKey: "subTypeId", sourceKey: "id" });


module.exports = MarketingPlan;
