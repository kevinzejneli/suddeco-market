// models/materialTaskModel.js
const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const Task = require('./taskModel');
const MaterialObj = require('./materialModel');

const ProductTask = sequelize.define(
	"ProductTask",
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
		taskName: {
			type: DataTypes.STRING(500),
			allowNull: true,
		},
	},
	{
		tableName: "material_tasks",
		timestamps: false,
	}
);

// Define associations AFTER model definitions
ProductTask.belongsTo(MaterialObj, {
	foreignKey: "materialId",
	targetKey: "materialId",
});
ProductTask.belongsTo(Task, { foreignKey: "taskId", targetKey: "taskId" });
MaterialObj.hasMany(ProductTask, {
	foreignKey: "materialId",
	sourceKey: "materialId",

});
Task.hasMany(ProductTask, { foreignKey: "taskId", sourceKey: "taskId" });

module.exports = ProductTask;
