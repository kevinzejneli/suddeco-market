const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Project = require("./Project");
const Room = require("./Room");
const Lead = require("./Lead");
const User = require("./User");

const jsonParserGetter = (fieldName) => ({
	type: DataTypes.JSON,
	defaultValue: [],
	get() {
		let value = this.getDataValue(fieldName);
		try {
			value = JSON.parse(value);
		} catch (e) {
			return value;
		}
		return value;
	},
});

const ProjectRoom = sequelize.define(
	"ProjectRoom",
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
		description: {
			type: DataTypes.TEXT('long'),
			allowNull: true,
		},
		width: {
			type: DataTypes.DOUBLE,
			allowNull: false,
		},
		height: {
			type: DataTypes.DOUBLE,
			allowNull: false,
		},
		deepth: {
			type: DataTypes.DOUBLE,
			allowNull: false,
		},
		floorStructures: jsonParserGetter('floorStructures'),
		wallStructures: jsonParserGetter('wallStructures'),
		roofStructures: jsonParserGetter('roofStructures'),
		roofLights: jsonParserGetter('roofLights'),
		projectId: {
			type: DataTypes.INTEGER,
			references: {
				model: Project,
				key: "id",
			},
			onDelete: "CASCADE",
		},
		roomId: {
			type: DataTypes.INTEGER,
			references: {
				model: Room,
				key: "id",
			},
			onDelete: "CASCADE",
		},
		isTemplate: {
			type: DataTypes.BOOLEAN,
			defaultValue: false, // Default value for isTemplate
			allowNull: false, // Ensure this field cannot be null
		},
		customerEmail: {
			type: DataTypes.STRING,
			allowNull: true, // Allow null if customer email is not mandatory
			references: {
				model: User,
				key: "email",
			},
		},
		isDefault: {
			type: DataTypes.BOOLEAN,
			defaultValue: false, // Default value for defaultTemplate
			allowNull: false, // Ensure this field cannot be null
		},
		// Additional columns can be added here if needed
	},
	{
		timestamps: true,
		tableName: "project_rooms", // Custom table name if needed
	}
);

Project.hasMany(ProjectRoom, { foreignKey: "projectId" });
Room.hasMany(ProjectRoom, { foreignKey: "roomId" });
ProjectRoom.belongsTo(Project, { foreignKey: "projectId" });
ProjectRoom.belongsTo(Room, { foreignKey: "roomId" });
ProjectRoom.belongsTo(User, { foreignKey: "customerEmail", targetKey: "email" });
User.hasMany(ProjectRoom, { foreignKey: "customerEmail", sourceKey: "email" });

module.exports = ProjectRoom;