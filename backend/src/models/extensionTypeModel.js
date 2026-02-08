const { DataTypes } = require('sequelize');
const {sequelize} = require('../config/database');

const ExtensionType = sequelize.define('ExtensionType', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'extension_type',
    timestamps: true, // adds createdAt and updatedAt
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = ExtensionType;