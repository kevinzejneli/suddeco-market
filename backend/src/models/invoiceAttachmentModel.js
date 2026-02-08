const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const Project = require('./Project');
const User = require('./User');
const Invoice = require("./invoiceModel");

// models/Attachment.js
const InvoiceAttachment = sequelize.define(
  "InvoiceAttachment",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    filename: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fileUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    uploadedBy: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    invoiceId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "invoice_attachments",
    timestamps: true,
  }
);

InvoiceAttachment.belongsTo(Invoice, {
  foreignKey: "invoiceId",
  targetKey: "id",
  as: "invoice",
});
InvoiceAttachment.belongsTo(User, {
  foreignKey: "uploadedBy",
  targetKey: "email",
  as: "user",
});

Invoice.hasMany(InvoiceAttachment, {
  foreignKey: "invoiceId",
  onDelete: "CASCADE",
});

User.hasMany(InvoiceAttachment, {
  foreignKey: "createdBy",
  sourceKey: "email",
  onDelete: "CASCADE",
  as: "user",
});

module.exports = InvoiceAttachment;
