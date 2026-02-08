const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Replace with your database connection
const Project = require('./Project');
const Room = require('./Room');
const Stage = require('./stageModel');
const Elements = require('./elementsModel');
// Assuming Task and Material models exist
const Task = require('./taskModel');
const Material = require('./materialModel');
const MaterialObj = require('./materialModel');

const ElementsHistory = sequelize.define(
  "ElementsHistory",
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
      onDelete: "CASCADE",
    },
    projectId: {
      type: DataTypes.INTEGER,
      references: {
        model: Project,
        key: "id",
      },
      onDelete: "SET NULL",
    },
    roomId: {
      type: DataTypes.INTEGER,
      references: {
        model: Room,
        key: "id",
      },
      onDelete: "SET NULL",
    },
    stageId: {
      type: DataTypes.INTEGER,
      references: {
        model: Stage,
        key: "id",
      },
      onDelete: "SET NULL",
    },
    taskId: {
      type: DataTypes.INTEGER,
      references: {
        model: Task,
        key: "id",
      },
      onDelete: "SET NULL",
    },
    materialId: {
      type: DataTypes.INTEGER,
      references: {
        model: MaterialObj,
        key: "id",
      },
      onDelete: "SET NULL",
    },
    qty: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    action: {
      type: DataTypes.ENUM("create", "update", "delete"),
      allowNull: false,
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "elements_history", // Custom table name for the history model
  }
);

ElementsHistory.belongsTo(Elements, { foreignKey: "elementId" });
Elements.hasMany(ElementsHistory, { foreignKey: "elementId" });

module.exports = ElementsHistory;
