const { DataTypes } = require('sequelize');
const {sequelize} = require('../config/database'); // Replace with your database connection

const Scope = sequelize.define('Scope', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        
    },
    description: {
        type: DataTypes.TEXT('long'),
        allowNull: false,
        
    },
    
}, {
    tableName: 'scopes', // Custom table name if needed
    timestamps: true, // Automatically add createdAt and updatedAt fields
});

module.exports = Scope;
