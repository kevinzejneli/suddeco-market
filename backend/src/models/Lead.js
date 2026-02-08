const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

// Define the Lead model
const Lead = sequelize.define(
	"Lead",
	{
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
			allowNull: false,
		},
		manager: {
			type: DataTypes.STRING,
			references: {
				model: "users",
				key: "email",
			},
			onDelete: "SET NULL",
			onUpdate: "NO ACTION",
		},

		firstName: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		lastName: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		company: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		vatNumber: {
			type: DataTypes.TEXT("medium"),
			allowNull: true,
		},
		email: {
			type: DataTypes.STRING,
			allowNull: false,
			validate: {
				isEmail: true,
			},
		},
		phone: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		website: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		status: {
			type: DataTypes.STRING,//client or new
			allowNull: false,
			defaultValue: "new",
		},
		address: {
			type: DataTypes.TEXT("medium"),
			allowNull: true,
		},
		city: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		state: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		zipCode: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		country: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		billingAddress: {
			type: DataTypes.TEXT("medium"),
			allowNull: true,
		},
		billingCity: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		billingState: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		billingZipCode: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		billingCountry: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		primaryContact: {
			type: DataTypes.STRING,
			allowNull: true,
			references: {
				model: "users",
				key: "email",
			},
			onDelete: "SET NULL",
			onUpdate: "NO ACTION",
		},
		source: {
			type: DataTypes.STRING,
			allowNull: true,
		},
	},
	{
		timestamps: true,
		tableName: "leads",
	}
);

module.exports = Lead;
