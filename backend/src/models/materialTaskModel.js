// models/materialTaskModel.js
const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const Task = require('./taskModel');
const MaterialObj = require('./materialModel');

const MaterialTask = sequelize.define(
	"MaterialTask",
	{
		id: {
			type: DataTypes.INTEGER,
			allowNull: false,
			primaryKey: true,
			autoIncrement: true,
		},
		materialId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			references: {
				model: MaterialObj,
				key: "materialId",
				
			},
		},
		taskId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			references: {
				model: Task,
				key: "taskId",
			},
		},
	},
	{
		tableName: "material_tasks",
		timestamps: false,
	}
);

// Define associations AFTER model definitions
MaterialTask.belongsTo(MaterialObj, {
	foreignKey: "materialId",
	targetKey: "materialId",
});
MaterialTask.belongsTo(Task, { foreignKey: "taskId", targetKey: "taskId" });
MaterialObj.hasMany(MaterialTask, {
	foreignKey: "materialId",
	sourceKey: "materialId",

});
Task.hasMany(MaterialTask, { foreignKey: "taskId", sourceKey: "taskId" });



module.exports = MaterialTask;
