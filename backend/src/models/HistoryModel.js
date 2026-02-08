const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const User = require('./User');

const HistoryLog = sequelize.define(
  "HistoryLog",
  {
    model: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    primaryKeyValue: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    changedBy: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: User,
        key: "email",
      },
    },
    changes: {
      type: DataTypes.JSON, // Store changes as JSON
      allowNull: true,
    },
    action: {
      type: DataTypes.ENUM("create", "update", "delete"),
        allowNull: true,
      defaultValue: "update",
    },
  },
  {
    tableName: "history_logs", // Define the table name
    timestamps: true, // Automatically adds `createdAt` and `updatedAt`
  }
);
HistoryLog.belongsTo(User, { foreignKey: "changedBy", targetKey: "email" });
User.hasMany(HistoryLog, { foreignKey: "changedBy", sourceKey: "email" });

module.exports = HistoryLog;
