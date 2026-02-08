const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const AffiliateProduct = require('./affiliateProductModel');
const Task = require('./taskModel');

// Define the relation table
const AffiliateProductTask = sequelize.define('AffiliateProductTask', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    affiliateProductId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: AffiliateProduct,
            key: 'id',
        },
    },
    taskId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Task,
            key: 'id',
        },
    },
}, {
    tableName: 'affiliate_product_tasks',
    timestamps: false,
});

// Define associations
AffiliateProduct.belongsToMany(Task, { through: AffiliateProductTask, foreignKey: 'affiliateProductId' });
Task.belongsToMany(AffiliateProduct, { through: AffiliateProductTask, foreignKey: 'taskId' });

module.exports = AffiliateProductTask;