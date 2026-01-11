const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ShippingMethod = sequelize.define('ShippingMethod', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nameAr: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'name_ar',
      validate: {
        notEmpty: { msg: 'Arabic name is required' },
      },
    },
    nameEn: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'name_en',
      validate: {
        notEmpty: { msg: 'English name is required' },
      },
    },
    descriptionAr: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'description_ar',
    },
    descriptionEn: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'description_en',
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: { args: [0], msg: 'Price cannot be negative' },
      },
    },
    estimatedDays: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'estimated_days',
    },
    icon: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    sortOrder: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  }, {
    tableName: 'shipping_methods',
    timestamps: true,
    underscored: true,
  });

  return ShippingMethod;
};