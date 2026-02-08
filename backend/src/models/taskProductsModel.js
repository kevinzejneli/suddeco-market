const { DataTypes } = require('sequelize');
const {sequelize} = require('../config/database'); // Adjust the path as needed
const Task = require('./taskModel'); // Adjust the path as needed
const Product = require('./productModel'); // Adjust the path as needed

const TaskProduct = sequelize.define('TaskProduct', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    taskId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Task,
            key: 'id',
        },
    },
    productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Product,
            key: 'id',
        },
    },
}, {
    tableName: 'task_products',
    timestamps: false,
});

Task.belongsToMany(Product, { through: TaskProduct, foreignKey: 'taskId' });
Product.belongsToMany(Task, { through: TaskProduct, foreignKey: 'productId' });

module.exports = TaskProduct;