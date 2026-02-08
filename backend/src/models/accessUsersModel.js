const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Replace with your database connection
const Project = require('./Project');
const User = require('./User');

const AccessUsers = sequelize.define(
	"AccessUsers",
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
		role: {
			type: DataTypes.STRING,
			// validate: {
			// 	isIn: ["edit", "view", "owner"],
			// },
			allowNull:true,
			defaultValue:'view'
		},
		userEmail: {
			type: DataTypes.STRING,
			references: {
				model: User,
				key: "email",
			},
			onDelete: "CASCADE",
		},
		// Additional columns can be added here
	},
	{
		tableName: "access_users", // Custom table name if needed
	}
);

module.exports = AccessUsers;
