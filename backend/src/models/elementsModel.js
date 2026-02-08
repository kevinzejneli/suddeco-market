const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Project = require("./Project");
const Stage = require('./stageModel');
const Task = require('./taskModel');
const ProjectRoom = require("./projectRoomModel");
const MaterialObj = require('./materialModel');
/**
 * elements are the join between projects, rooms, stages, materials, tasks
 */
const Elements = sequelize.define(
  "Elements",
  {
    elementId: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    projectId: {
      type: DataTypes.INTEGER,
      references: {
        model: Project,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    roomId: {
      type: DataTypes.INTEGER,
      references: {
        model: ProjectRoom,
        key: "id",
      },
    },
    stageId: {
      type: DataTypes.INTEGER,
      references: {
        model: Stage,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    taskId: {
      type: DataTypes.INTEGER,
      references: {
        model: Task,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    materialId: {
      type: DataTypes.INTEGER,
      references: {
        model: MaterialObj,
        key: "id",
      },
      allowNull: true,
      onDelete: "CASCADE",
    },
    qty: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    margin: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    materialCost: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    labourCost: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    // Additional columns can be added here if needed
  },
  {
    tableName: "allElements", // Custom table name if needed
  }
);

Elements.belongsTo(Project, { foreignKey: "projectId" }); // Adds projectId to Elements
Elements.belongsTo(ProjectRoom, { foreignKey: "roomId" });
Elements.belongsTo(Stage, { foreignKey: "stageId" });
Elements.belongsTo(Task, { foreignKey: "taskId" });
Elements.belongsTo(MaterialObj, { foreignKey: "materialId" });
Project.hasMany(Elements, { foreignKey: "projectId" });
ProjectRoom.hasMany(Elements, { foreignKey: "roomId" });
Stage.hasMany(Elements, { foreignKey: "stageId" });
Task.hasMany(Elements, { foreignKey: "taskId" });
MaterialObj.hasMany(Elements, { foreignKey: "materialId" });


module.exports = Elements;
