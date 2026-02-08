const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Replace with your database connection
const Labour = require('./labourModel');
const Task = require('./taskModel');

const TaskCost = sequelize.define(
	"TaskCost",
	{
		tradeId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			references: {
				model: Labour,
				key: "tradeId",
			},
		},
		taskId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			primaryKey:true,
			references: {
				model: Task,
				key: "taskId",
			},
		},
		quantity: {
			type: DataTypes.DOUBLE(10,4),
			allowNull: true,
		},
		hour: {
			type: DataTypes.DOUBLE(10,4),
			allowNull: true,
		},
	},
	{
		tableName: "task_costs", // Custom table name if needed
		timestamps:false
	}
);

// Define relationships
Labour.hasOne(TaskCost, {
	foreignKey: "tradeId",
	as: "taskCost", // Alias for the association
	sourceKey: "tradeId",
});
TaskCost.belongsTo(Labour, {
	foreignKey: "tradeId",
	as: "labour", // Alias for the reverse association
	targetKey: "tradeId",
});

Task.hasOne(TaskCost, {
	foreignKey: "taskId",
	as: "taskCost", // Alias for the association
	sourceKey: "taskId",
});
TaskCost.belongsTo(Task, {
	foreignKey: "taskId",
	as: "cost", // Alias for the reverse association
	targetKey: "taskId",
});

module.exports = TaskCost;
