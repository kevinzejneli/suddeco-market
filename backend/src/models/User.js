const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const bcrypt = require("bcryptjs");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    logo: {
      type: DataTypes.TEXT, // URL or file path (can be long base64 or URL)
      allowNull: true,
      defaultValue: "N/A",
    },
    firstName: {
      type: DataTypes.STRING(100), // Typical first name length
      allowNull: false,
      defaultValue: "N/A",
    },
    lastName: {
      type: DataTypes.STRING(100), // Typical last name length
      allowNull: false,
      defaultValue: "N/A",
    },
    email: {
      type: DataTypes.STRING(150), // Standard email length
      allowNull: false,
      collate: "utf8mb4_general_ci", // Set collation for the entire table
    },
    phone: {
      type: DataTypes.STRING(20), // Phone number with country code
      allowNull: false,
      defaultValue: "N/A",
    },
    companyName: {
      type: DataTypes.STRING(200), // Company name
      allowNull: true,
      defaultValue: "N/A",
    },
    website: {
      type: DataTypes.TEXT, // URL length
      allowNull: true,
      defaultValue: "N/A",
    },
    address: {
      type: DataTypes.TEXT, // Address can vary in length
      allowNull: false,
      defaultValue: "N/A",
    },
    city: {
      type: DataTypes.STRING(100), // City name
      allowNull: false,
      defaultValue: "N/A",
    },
    zipCode: {
      type: DataTypes.STRING(20), // Zip/postal code
      allowNull: false,
      defaultValue: "N/A",
    },
    password: {
      type: DataTypes.STRING(255), // Hashed password (bcrypt, etc.)
      allowNull: false,
      defaultValue: "123456!",

      validate: {
        len: [6, 100], // Password length should be at least 6 characters
      },
    },
    margin: {
      type: DataTypes.DOUBLE(10, 3),
      allowNull: true,
      defaultValue: 0.25,
    },
    role: {
      type: DataTypes.STRING(50), // User role (admin, user, etc.)
      allowNull: true,
    },
    accountName: {
      type: DataTypes.STRING(200), // Bank account holder name
      allowNull: true,
      defaultValue: "",
    },
    accountNumber: {
      type: DataTypes.STRING(50), // Bank account number
      allowNull: true,
      defaultValue: "",
    },
    sortCode: {
      type: DataTypes.STRING(20), // Bank sort code
      allowNull: true,
      defaultValue: "",
    },
    bankName: {
      type: DataTypes.STRING(150), // Bank name
      allowNull: true,
      defaultValue: "",
    },
    swiftCode: {
      type: DataTypes.STRING(20), // SWIFT/BIC code (8-11 chars)
      allowNull: true,
      defaultValue: "",
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true, // Default value for isActive
      allowNull: false, // Ensure this field cannot be null
    },
    credits: {
      type: DataTypes.DOUBLE(10, 2),
      defaultValue: 0.00, // Default value for credits
      allowNull: false, // Ensure this field cannot be null
    },
  },
  {
    indexes: [
      {
        unique: true,
        fields: ["email"],
      },
    ],
    collate: "utf8_general_ci",
    tableName: "users", // Custom table name if needed
    timestamps: true, // Automatically add createdAt and updatedAt fields
    hooks: {
      beforeCreate: async (user) => {
        if (user.password) {
          user.password = await bcrypt.hash(user.password, 10);
        }
      },
      beforeUpdate: async (user) => {
        if (user.changed('password')) {
          user.password = await bcrypt.hash(user.password, 10);
        }
      }
    }
  }
);



// Instance method to check password
User.prototype.validatePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

// Class method to find by email and validate password
User.authenticate = async function (email, password) {
  const user = await this.findOne({ where: { email } });
  if (!user) return null;

  const isValid = await user.validatePassword(password);
  if (!isValid) return null;

  return user;
};

// Override toJSON to exclude password
User.prototype.toJSON = function () {
  const values = { ...this.get() };
  delete values.password;
  return values;
};

module.exports = User;
