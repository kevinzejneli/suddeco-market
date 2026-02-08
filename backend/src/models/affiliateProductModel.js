const { DataTypes } = require('sequelize');
const {sequelize} = require('../config/database'); // Adjust the path if necessary

const AffiliateProduct = sequelize.define('AffiliateProduct', {
    productName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    productSku: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    productDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    productPrice: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    productUnit: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    productCoverage: {
        type: DataTypes.FLOAT,
        allowNull: true,
    },
    productUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    productImgUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    supplier: {
        type: DataTypes.STRING,
        allowNull: true,
    },
}, {
    tableName: 'affiliate_products',
    timestamps: true, // Adds createdAt and updatedAt fields
});

module.exports = AffiliateProduct;