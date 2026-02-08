const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Room = sequelize.define(
  "Room",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    category: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    defaultWidth: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    defaultHeight: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    defaultDepth: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: false,
    },
  },
  {
    tableName: "rooms",
    timestamps: true,
  }
);

module.exports = Room;
