const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const Project = require('./Project');
const User = require('./User');

// models/Attachment.js
const Attachment = sequelize.define(
	"Attachment",
	{
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
		},
		filename: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		fileUrl: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		uploadedBy: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		projectId: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
		
	},
	{
		tableName: "attachments",
		timestamps: true,
	}
);

Attachment.belongsTo(Project, {
	foreignKey: "projectId",
	targetKey: "id",
	as: "project",
});
Attachment.belongsTo(User, {
	foreignKey: "uploadedBy",
	targetKey: "email",
	as: "user",
});

Project.hasMany(Attachment, { foreignKey: "projectId", onDelete: "CASCADE" });

User.hasMany(Attachment, {
	foreignKey: "uploadedBy",
	sourceKey: "email",
	onDelete: "CASCADE",
	as:'user'
});

module.exports = Attachment;
