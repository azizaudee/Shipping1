const { Sequelize } = require('sequelize');
const config = require('../config/database');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

// Create Sequelize instance
const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging,
    define: dbConfig.define,
    pool: dbConfig.pool,
  }
);

// Import models
const User = require('./User')(sequelize);
const City = require('./City')(sequelize);
const ShippingMethod = require('./ShippingMethod')(sequelize);
const ShippingRequest = require('./ShippingRequest')(sequelize);

// Define associations
// ShippingRequest belongs to pickup city
ShippingRequest.belongsTo(City, {
  as: 'pickupCity',
  foreignKey: 'pickupCityId',
});

// ShippingRequest belongs to destination city
ShippingRequest.belongsTo(City, {
  as: 'destinationCity',
  foreignKey: 'destinationCityId',
});

// ShippingRequest belongs to shipping method
ShippingRequest.belongsTo(ShippingMethod, {
  as: 'shippingMethod',
  foreignKey: 'shippingMethodId',
});

// ShippingRequest belongs to assigned employee (User)
ShippingRequest.belongsTo(User, {
  as: 'assignedEmployee',
  foreignKey: 'assignedEmployeeId',
});

// User has many assigned shipping requests
User.hasMany(ShippingRequest, {
  as: 'assignedRequests',
  foreignKey: 'assignedEmployeeId',
});

// City has many shipping requests (as pickup)
City.hasMany(ShippingRequest, {
  as: 'pickupRequests',
  foreignKey: 'pickupCityId',
});

// City has many shipping requests (as destination)
City.hasMany(ShippingRequest, {
  as: 'destinationRequests',
  foreignKey: 'destinationCityId',
});

// ShippingMethod has many shipping requests
ShippingMethod.hasMany(ShippingRequest, {
  as: 'requests',
  foreignKey: 'shippingMethodId',
});

// Export models and sequelize instance
module.exports = {
  sequelize,
  Sequelize,
  User,
  City,
  ShippingMethod,
  ShippingRequest,
};