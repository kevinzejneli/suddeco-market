const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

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
				model: "projects",
				key: "id",
			},
			onDelete: "CASCADE",
		},
		scopeId: {
			type: DataTypes.INTEGER,
			references: {
				model: "scopes",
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
