const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const Project = require('./Project');
const User = require('./User');
const Lead = require('./Lead');

const Orders = sequelize.define(
  "Orders",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    projectId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Project,
        key: "id",
      },
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    details: {
      type: DataTypes.TEXT("long"),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("processing", "shipped", "delivered", "cancelled"),
      allowNull: false,
      defaultValue: "processing",
    },
    createdFrom: {
      type: DataTypes.STRING,
      references: {
        model: User,
        key: "email",
      },
      allowNull: false,
    },
    createdFor: {
      type: DataTypes.STRING,
      allowNull: true,
      references: {
        model: Lead,
        key: "email",
      },
    },
  },
  {
    tableName: "orders",
    timestamps: true,
  }
);

// Relationships
Project.hasMany(Orders, { foreignKey: "projectId", as: "orders" });
Orders.belongsTo(Project, { foreignKey: "projectId", as: "project" });

User.hasMany(Orders, {
  foreignKey: "createdFrom",
  sourceKey: "email",
});
Orders.belongsTo(User, {
  as: "CreatedFromUser",
  foreignKey: "createdFrom",
  targetKey: "email",
});

Lead.hasMany(Orders, {
  foreignKey: "createdFor",
  sourceKey: "email",
});
Orders.belongsTo(Lead, {
  as: "CreatedForUser",
  foreignKey: "createdFor",
  targetKey: "email",
});

module.exports = Orders;
