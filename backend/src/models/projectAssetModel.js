const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Replace with your database connection
const Project = require('./Project');

const ProjectAsset = sequelize.define(
  "ProjectAsset",
  {
    id: {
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
    pdfPath: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    imagePath: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "project_assets", // Optional custom table name
  }
);

// Define associations if needed
ProjectAsset.belongsTo(Project, {
  foreignKey: "projectId",
});

Project.hasMany(ProjectAsset, {
  foreignKey: "projectId",
});


module.exports = ProjectAsset;
