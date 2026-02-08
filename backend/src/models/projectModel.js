const { DataTypes } = require("sequelize");
const sequelize = require('../config/database'); // Replace with your database connection
const Scope = require("./scopeModel");
const User = require('./User');
const ProjectScope = require("./projectScopeModel");
const AccessUsers = require("./accessUsersModel");
const Lead = require('./Lead');

const Project = sequelize.define(
  "Project",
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
      type: DataTypes.TEXT("long"),
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING(50), // Project status
      allowNull: false,
      // validate: {
      // 	isIn: ["new", "scheduled", "on_going", "finished"],
      // },
      defaultValue: "new",
    },
    location: {
      type: DataTypes.STRING(200), // Full location description
      allowNull: true,
    },
    address: {
      type: DataTypes.TEXT, // Address can be long
      allowNull: false,
    },
    zipCode: {
      type: DataTypes.STRING(20), // Zip/postal code
      allowNull: true,
    },
    city: {
      type: DataTypes.STRING(100), // City name
      allowNull: true,
    },
    state: {
      type: DataTypes.STRING(100), // State/country name
      allowNull: true,
      defaultValue: "United Kingdom",
    },
    region: {
      type: DataTypes.STRING(100), // Region name
      allowNull: true,
    },
    projectType: {
      type: DataTypes.STRING(100), // Project type
      allowNull: true,
    },
    buildingCategory: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    propertyType: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    specification: {
      type: DataTypes.STRING(50), // Specification level
      allowNull: false,
      validate: {
        isIn: [["basic", "standard", "high"]], // Define regions options here
      },
      defaultValue: "standard",
    },
    totalCost: {
      type: DataTypes.STRING(50), // Total cost as string with currency
      allowNull: false,
      defaultValue:0
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    lat: {
      type: DataTypes.DOUBLE(10, 8),
      allowNull: true,
    },
    lng: {
      type: DataTypes.DOUBLE(11, 8),
      allowNull: true,
    },
    averageWorkers: {
      type: DataTypes.INTEGER,
      defaultValue:1,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: DataTypes.NOW,
    },
    createdFrom: {
      type: DataTypes.STRING(150), // Email address
      allowNull: false,
      references: {
        model: User,
        key: "email",
      },
    },
    createdFor: {
      type: DataTypes.STRING(150), // Email address
      allowNull: true,
      references: {
        model: Lead,
        key: "email",
      },
    },
    labourMargin: {
      type: DataTypes.DOUBLE(10, 3),
      allowNull: true,
      defaultValue: 0.25,
    },
    materialMargin: {
      type: DataTypes.DOUBLE(10, 3),
      allowNull: true,
      defaultValue: 0.25,
    },
    scale: {
      type: DataTypes.DOUBLE,
      allowNull: true,
      defaultValue: 100, // Default scale value
    },

    // This field is used to track who last updated the project
    updatedFrom: {
      type: DataTypes.STRING(150), // Email address
      allowNull: true,
      validate: {
        isEmail: true, // the validation of which user has updated it will be done via email
      },
    },
    drawingPdfPath: {
      type: DataTypes.TEXT, // File path can be long
      allowNull: true,
    },
    isPaid: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    paidArea: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    tableName: "projects", // Custom table name if needed
    timestamps: true, // Automatically add createdAt and updatedAt fields
  }
);

// Association of project with scope, access users and rooms
Project.belongsToMany(Scope, {
  through: { model: ProjectScope, unique: false },
  foreignKey: "projectId",
  onDelete: "CASCADE",
});
Scope.belongsToMany(Project, {
  through: { model: ProjectScope, unique: false },
  foreignKey: "scopeId",
  onDelete: "CASCADE",
});

Project.belongsToMany(User, {
  through: { model: AccessUsers, unique: false },
  foreignKey: "projectId",
  targetKey: "email",
  onDelete: "CASCADE",
  as: "accessUsers",
});
User.belongsToMany(Project, {
  through: { model: AccessUsers, unique: false },
  foreignKey: "userEmail",
  sourceKey: "email",
  onDelete: "CASCADE",
  as: "accessUsers",
});

User.hasMany(Project, {
  foreignKey: "createdFrom",
  sourceKey: "email",
  onDelete: "CASCADE",
  as: "owner",
});
Project.belongsTo(User, {
  foreignKey: "createdFrom",
  targetKey: "email",
  as: "owner",
});

Lead.hasMany(Project, {
  foreignKey: "createdFor",
  sourceKey: "email",
  onDelete: "CASCADE",
  as: "client",
});
Project.belongsTo(Lead, {
  foreignKey: "createdFor",
  targetKey: "email",
  as: "client",
});

module.exports = Project;
