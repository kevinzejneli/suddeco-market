const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Replace with your database connection
const Project = require('./Project');
const Scope = require("./scopeModel");

const ProjectScope = sequelize.define(
	"ProjectScope",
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
		scopeId: {
			type: DataTypes.INTEGER,
			references: {
				model: Scope,
				key: "id",
			},
			onDelete: "CASCADE",
		},
		// Additional columns can be added here
	},
	{
		tableName: "project_scope", // Custom table name if needed
	}
);

module.exports = ProjectScope;
