const sequelize = require('../config/database');
const { DataTypes } = require("sequelize");
const Floor = require("./floorModel");

const Apartment = sequelize.define("Apartment", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  floorId: {
    type: DataTypes.INTEGER, 
    allowNull: false,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  isTemplate: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
   
});
Floor.hasMany(Apartment, { foreignKey: "floorId" });
Apartment.belongsTo(Floor, { foreignKey: "floorId" });

module.exports = Apartment;
