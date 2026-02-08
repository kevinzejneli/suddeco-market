const { DataTypes } = require("sequelize");
const {sequelize} = require('../config/database'); // Adjust the path to your database configuration
const User = require('./User');

const Profession = sequelize.define(
	"Profession",
	{
		id: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true,
		},
		user: {
			type: DataTypes.STRING,
			allowNull: false,
			references: {
				model: User,
				key: "email",
			},
		},
		profession: {
			type: DataTypes.STRING,
			allowNull: false,
		},
	},
	{
		timestamps: true, // Adds `createdAt` and `updatedAt` columns
		tableName: "professions", // Optional: Specify the table name
	}
);

User.hasMany(Profession, {
	foreignKey: "user",
	sourceKey: "email",
	onDelete: "CASCADE",
    onUpdate: "NO ACTION",
	as: "professions",
});

Profession.belongsTo(User, {
	foreignKey: "user",
	sourceKey: "email",
	onDelete: "CASCADE",
    onUpdate: "NO ACTION",
	as: "professionals",
});

module.exports = Profession;
