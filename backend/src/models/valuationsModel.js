const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Update the path to your Sequelize instance
const Project = require('./Project');
const User = require('./User');
const Lead = require('./Lead');

const Valuations = sequelize.define(
  "Valuations",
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
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT("long"),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("success", "pending", "rejected"),
      allowNull: false,
      defaultValue: "pending",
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
    tableName: "valuations",
    timestamps: true,
  }
);
// Relationships
Project.hasMany(Valuations, { foreignKey: "projectId", as: "valuations" });
Valuations.belongsTo(Project, { foreignKey: "projectId", as: "project" });
User.hasMany(Valuations, {
  foreignKey: "createdFrom",
  sourceKey: "email",
});
Lead.hasMany(Valuations, {
  foreignKey: "createdFor",
  sourceKey: "email",
});
Valuations.belongsTo(User, { as: "CreatedFromUser", foreignKey: "createdFrom", targetKey: "email" });
Valuations.belongsTo(Lead, { as: "CreatedForUser", foreignKey: "createdFor", targetKey: "email" });
module.exports = Valuations;
