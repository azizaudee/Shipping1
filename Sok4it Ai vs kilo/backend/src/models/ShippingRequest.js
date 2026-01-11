const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ShippingRequest = sequelize.define('ShippingRequest', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    trackingNumber: {
      type: DataTypes.STRING(20),
      unique: true,
      allowNull: false,
      field: 'tracking_number',
    },
    customerName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'customer_name',
      validate: {
        notEmpty: { msg: 'Customer name is required' },
      },
    },
    customerEmail: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'customer_email',
      validate: {
        isEmail: { msg: 'Please provide a valid email address' },
        notEmpty: { msg: 'Customer email is required' },
      },
    },
    customerPhone: {
      type: DataTypes.STRING(20),
      allowNull: false,
      field: 'customer_phone',
      validate: {
        notEmpty: { msg: 'Phone number is required' },
      },
    },
    pickupCityId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'pickup_city_id',
      references: {
        model: 'cities',
        key: 'id',
      },
    },
    destinationCityId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'destination_city_id',
      references: {
        model: 'cities',
        key: 'id',
      },
    },
    shippingMethodId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'shipping_method_id',
      references: {
        model: 'shipping_methods',
        key: 'id',
      },
    },
    pickupAddress: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'pickup_address',
    },
    destinationAddress: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'destination_address',
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    weight: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('pending', 'confirmed', 'assigned', 'picked_up', 'in_transit', 'delivered', 'cancelled'),
      defaultValue: 'pending',
      allowNull: false,
    },
    assignedEmployeeId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'assigned_employee_id',
      references: {
        model: 'users',
        key: 'id',
      },
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    paymentMethod: {
      type: DataTypes.ENUM('cash', 'paypal', 'pending'),
      defaultValue: 'pending',
      field: 'payment_method',
    },
    paymentStatus: {
      type: DataTypes.ENUM('pending', 'paid', 'failed', 'refunded'),
      defaultValue: 'pending',
      field: 'payment_status',
    },
    paypalTransactionId: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'paypal_transaction_id',
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    estimatedDelivery: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'estimated_delivery',
    },
    deliveredAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'delivered_at',
    },
  }, {
    tableName: 'shipping_requests',
    timestamps: true,
    underscored: true,
    hooks: {
      beforeCreate: async (request) => {
        // Generate tracking number: SARS + timestamp + random
        const timestamp = Date.now().toString(36).toUpperCase();
        const random = Math.random().toString(36).substring(2, 6).toUpperCase();
        request.trackingNumber = `SARS${timestamp}${random}`;
      },
    },
  });

  return ShippingRequest;
};