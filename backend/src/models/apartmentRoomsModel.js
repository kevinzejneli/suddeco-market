const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const Apartment = require("./apartmentModel");
const ProjectRoom = require("./projectRoomModel");

const ApartmentRoom = sequelize.define(
  "ApartmentRoom",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    apartmentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    projectRoomId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "apartment_rooms",
    timestamps: false,
  }
);

// Relations
Apartment.hasMany(ApartmentRoom, { foreignKey: "apartmentId" });
ApartmentRoom.belongsTo(Apartment, { foreignKey: "apartmentId" });

ProjectRoom.hasMany(ApartmentRoom, { foreignKey: "projectRoomId" });
ApartmentRoom.belongsTo(ProjectRoom, { foreignKey: "projectRoomId" });

module.exports = ApartmentRoom;
