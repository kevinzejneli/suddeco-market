const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const Project = require('./Project');
const User = require('./User');

// models/MeasurementImages.js
const MeasurementImages = sequelize.define(
	"MeasurementImages",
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
			allowNull: true,
			references: {
				model: Project,
				key: "id",
			},
		},
		
	},
	{
		tableName: "measurment_images",
		timestamps: true,
	}
);

MeasurementImages.belongsTo(Project, {
	foreignKey: "projectId",
	targetKey: "id",
	// as: "imageProject",
});
MeasurementImages.belongsTo(User, {
	foreignKey: "uploadedBy",
	targetKey: "email",
	// as: "ImageUploader",
});

Project.hasMany(MeasurementImages, { foreignKey: "projectId", onDelete: "CASCADE" });

User.hasMany(MeasurementImages, {
	foreignKey: "uploadedBy",
	sourceKey: "email",
	onDelete: "CASCADE",
	// as:'user'
});

module.exports = MeasurementImages;
