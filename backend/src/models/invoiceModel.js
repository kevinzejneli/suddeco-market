const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const Project = require('./Project');
const User = require('./User');
const Valuations = require("./valuationsModel");
const Lead = require('./Lead');

const Invoice = sequelize.define(
  "Invoice",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("draft", "sent", "paid", "cancelled"),
      allowNull: true,
      defaultValue: "draft",
    },
    description: {
      type: DataTypes.TEXT("long"),
      allowNull: true,
    },
    projectId: {
      type: DataTypes.INTEGER,
      references: {
        model: Project,
        key: "id",
      },
      allowNull: false,
    },
    valuationReference: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Valuations,
        key: "id",
      },
    },
    vat: {
      type: DataTypes.DECIMAL(10, 4),
      allowNull: true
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
      references: {
        model: Lead,
        key: "email",
      },
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "invoices",
  }
);

Invoice.belongsTo(Project, { foreignKey: "projectId" });
Project.hasMany(Invoice, { foreignKey: "projectId" });

Invoice.belongsTo(Valuations, { foreignKey: "valuationReference" });
Valuations.hasMany(Invoice, { foreignKey: "valuationReference" });

Invoice.belongsTo(User, {
  as: "CreatedFromUser",
  foreignKey: "createdFrom",
  targetKey: "email",
});
Invoice.belongsTo(Lead, {
  as: "CreatedForUser",
  foreignKey: "createdFor",
  targetKey: "email",
});

User.hasMany(Invoice, {
  as: "InvoicesCreatedFrom",
  foreignKey: "createdFrom",
  sourceKey: "email",
});
Lead.hasMany(Invoice, {
  as: "InvoicesCreatedFor",
  foreignKey: "createdFor",
  sourceKey: "email",
});
module.exports = Invoice;
