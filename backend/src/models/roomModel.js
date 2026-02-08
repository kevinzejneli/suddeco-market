const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Replace with your database connection

const Room = sequelize.define('Room', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    scopeId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,

    },
    type: {
        type: DataTypes.ENUM('room', 'shell'),
        allowNull: false,

    },
    projectType: {
        type: DataTypes.JSON,
        allowNull: true,
        defaultValue: [],
    },
    icon: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    description: {
        type: DataTypes.TEXT('long'),
        allowNull: false,

    },
    popularity: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: DataTypes.NOW
    }

}, {
    tableName: 'rooms', // Custom table name if needed
    timestamps: true, // Automatically add createdAt and updatedAt fields
});

module.exports = Room;
