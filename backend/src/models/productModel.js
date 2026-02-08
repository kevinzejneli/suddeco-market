const { DataTypes } = require('sequelize');
const {sequelize} = require('../config/database');
const User= require('./User');

const Product = sequelize.define('Product', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    supplier: {
        type: DataTypes.STRING,
        allowNull: false
    },
    sku: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    category1: {
        type: DataTypes.STRING,
        allowNull: true
    },
    category2: {
        type: DataTypes.STRING,
        allowNull: true
    },
    category3: {
        type: DataTypes.STRING,
        allowNull: true
    },
    category4: {
        type: DataTypes.STRING,
        allowNull: true
    },
    category5: {
        type: DataTypes.STRING,
        allowNull: true
    },
    photo_url: {
        type: DataTypes.STRING,
        allowNull: true
    },
    photo_url2: {
        type: DataTypes.STRING,
        allowNull: true
    },
    product_url: {
        type: DataTypes.STRING,
        allowNull: true
    },
    unit: {
        type: DataTypes.STRING,
        allowNull: true
    },
    time_per_unit: {
        type: DataTypes.STRING,
        allowNull: true
    },
    labour_type: {
        type: DataTypes.STRING,
        allowNull: true
    },
    scope: {
        type: DataTypes.STRING,
        allowNull: true
    },
    area: {
        type: DataTypes.STRING,
        allowNull: true
    },
    margin: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue:"admin@suddeco.com",
        references: {
            model: User,
            key: 'email',
        },
    },
    materialId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue:null,
    },
}, {
    tableName: 'products',
    timestamps: true
});

module.exports = Product;
// // Associations
User.hasMany(Product, { foreignKey: 'email', sourceKey: 'email',as:'products' });
Product.belongsTo(User, { foreignKey: 'email', targetKey: 'email',as:'user' });
