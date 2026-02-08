const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Replace with your database connection

const Stage = sequelize.define('Stage', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    stageId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        
    },
    stage: {
        type: DataTypes.STRING,
        allowNull: false,
        
    },
    priority:{
        type:DataTypes.INTEGER,
        allowNull:true,
    }
    
}, {
    tableName: 'stages', // Custom table name if needed
    timestamps: true, // Automatically add createdAt and updatedAt fields
});

module.exports = Stage;