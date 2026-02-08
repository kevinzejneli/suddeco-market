const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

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
      allowNull: true,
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
      allowNull: true,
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
      allowNull: true,
      defaultValue: "standard",
    },
    totalCost: {
      type: DataTypes.STRING(50), // Total cost as string with currency
      allowNull: false,
      defaultValue: '0',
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
      defaultValue: 1,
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
      allowNull: true,
      references: {
        model: "users",
        key: "email",
      },
    },
    createdFor: {
      type: DataTypes.STRING(150), // Email address
      allowNull: true,
      references: {
        model: "leads",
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

module.exports = Project;
