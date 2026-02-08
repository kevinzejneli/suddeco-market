const { DataTypes } = require('sequelize');
const {sequelize} = require('../config/database'); // Adjust path as needed
const Project = require('./Project');

const Shape = sequelize.define('Shape', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    shapes: {
        type: DataTypes.JSON,
        allowNull: false,
    },
    
    projectId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Project, // Table name
            key: 'id',
        },
    },
}, {
    timestamps: true,
    tableName: 'shapes',
});

Project.hasMany(Shape, { foreignKey: 'projectId' });
Shape.belongsTo(Project, { foreignKey: 'projectId' });

module.exports = Shape;