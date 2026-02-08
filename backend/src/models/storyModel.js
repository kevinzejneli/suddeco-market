const {sequelize} = require('../config/database');
const { DataTypes } = require('sequelize');
const Project = require('./Project');

const Floor = sequelize.define('Floor', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    projectId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    floorId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 1,
    }
});

Project.hasMany(Floor, { foreignKey: 'projectId' });
Floor.belongsTo(Project, { foreignKey: 'projectId' });

module.exports = Floor;