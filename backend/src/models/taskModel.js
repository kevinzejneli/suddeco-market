const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const Stage = require('./stageModel');

const Task = sequelize.define(
	"Task",
	{
		id: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true,
		},
		taskId: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
		task: {
			type: DataTypes.STRING(255),
		},
		roomArea: {
			type: DataTypes.STRING,
			allowNull:true
		},
		unitId: {
			type: DataTypes.INTEGER,
			allowNull:true,
		},
		unit: {
			type: DataTypes.STRING(50),
			allowNull: false,
		},
		unitPlural: {
			type: DataTypes.STRING(50),
			allowNull:true,
		},
		ratio: {
			type: DataTypes.DECIMAL(10, 2),
			allowNull:true,
		},
		action: {
			type: DataTypes.STRING(255),
			allowNull:true,
		},
		elementId: {
			type: DataTypes.INTEGER,
			allowNull:true,
		},
		stage: {
			type: DataTypes.STRING(255),
			allowNull:true,
		},
		stageId: {
			type: DataTypes.INTEGER,
			references: {
				model: Stage,
				key: "stageId",
			},
		},
		cssElementId: {
			type: DataTypes.INTEGER,
			allowNull:true,
		},
		cssElement: {
			type: DataTypes.STRING(255),
			allowNull:true,
		},
		type: {
			type: DataTypes.STRING(50),
			defaultValue: "COMMON",
			allowNull:true,
		},
		otherStage: {
			type: DataTypes.BOOLEAN,
			allowNull:true,
		},
		displayName: {
			type: DataTypes.STRING(255),
		},
	},
	{
		tableName: "tasks",
		timestamps: false,
	}
);

Stage.hasMany(Task, {
	foreignKey: "stageId",
	sourceKey: "stageId",
	onDelete: "CASCADE",
});

Task.belongsTo(Stage, {
	foreignKey: "stageId",
	targetKey: "stageId",
	onDelete: "CASCADE",
});

module.exports = Task;
