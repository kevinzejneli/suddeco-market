const { DataTypes } = require('sequelize');
const {sequelize} = require('../config/database');
const Invoice = require('./invoiceModel');
const Valuations = require('./valuationsModel');
const User = require('./User');

const GeneralAttachment = sequelize.define('GeneralAttachment', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    fileName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    fileType: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    filePath: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    associatedModel: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    createdBy: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
            model: User,
            key: 'email',
        }
    },
    associatedModelId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: 'general_attachments',
    timestamps: true,
});

GeneralAttachment.belongsTo(Invoice, {
    foreignKey: 'associatedModelId',
    constraints: false,
    
});

GeneralAttachment.belongsTo(Valuations, {
    foreignKey: 'associatedModelId',
    constraints: false,
    
});

GeneralAttachment.belongsTo(User, {
    foreignKey: 'createdBy',
    targetKey: 'email',
    as: 'creator'
});

module.exports = GeneralAttachment;
