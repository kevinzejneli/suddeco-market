const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Replace with your database connection

const Labour = sequelize.define('Labour', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    tradeId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        
    },
    trade: {
        type: DataTypes.STRING,
        allowNull: false,
        
    },
    cost:{
        type:DataTypes.DOUBLE,
        allowNull:false,
    },
    margin:{
        type:DataTypes.DOUBLE,
        allowNull:false,
    },
    customerEmail:{
        type:DataTypes.STRING,
        validate:{
            isEmail:true
        }
    }
    
}, {
    tableName: 'labour', // Custom table name if needed
    timestamps: true, // Automatically add createdAt and updatedAt fields
});

module.exports = Labour;
