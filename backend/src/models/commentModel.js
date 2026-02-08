const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Update the path to your Sequelize instance
const Project = require('./Project');
const User = require('./User');

const Comment = sequelize.define(
	"Comment",
	{
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
		},
		content: {
			type: DataTypes.TEXT,
			allowNull: false,
		},
		projectId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			references: {
				model: Project,
				key: "id",
			},
		},
		createdBy: {
			type: DataTypes.STRING,
			allowNull: false,
			references: {
				model: User,
				key: "email",
			},
		},
	},
	{
		tableName: "comments",
		timestamps: true,
	}
);

module.exports = Comment;

// Inside your Project model definition:
Project.hasMany(Comment, { foreignKey: "projectId", onDelete: "CASCADE" });
Comment.belongsTo(Project, { foreignKey: "projectId" });

User.hasMany(Comment, {
	foreignKey: "createdBy",
	sourceKey: "email",
	onDelete: "CASCADE",
});
Comment.belongsTo(User, { foreignKey: "createdBy", targetKey: "email" });
