const { DataTypes } = require("sequelize");
const sequelize = require('../config/database');
const User = require('./User');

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
				model: User,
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
				model: User,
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

Lead.belongsTo(User, {
	foreignKey: "manager",
	targetKey: "email",
	as: "managerDetails", // Optional alias for easier access
});

User.hasMany(Lead, {
	foreignKey: "manager",
	sourceKey: "email",
	as: "managedLeads", // Optional alias
});

Lead.belongsTo(User, {
	foreignKey: "primaryContact",
	targetKey: "email",
	as: "primaryContactDetails", // Optional alias for easier access
});

User.hasMany(Lead, {
	foreignKey: "primaryContact",
	sourceKey: "email",
	as: "primaryContactLeads", // Optional alias
});
