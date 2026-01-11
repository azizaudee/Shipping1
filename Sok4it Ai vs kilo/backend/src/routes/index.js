const express = require('express');
const router = express.Router();

// Import route modules
const authRoutes = require('./auth');
const shippingRequestsRoutes = require('./shippingRequests');
const citiesRoutes = require('./cities');
const shippingMethodsRoutes = require('./shippingMethods');
const usersRoutes = require('./users');
const contactRoutes = require('./contact');
const paymentsRoutes = require('./payments');

// API Health check
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'SARS API is running',
    messageAr: 'واجهة برمجة تطبيقات SARS تعمل',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// Mount routes
router.use('/auth', authRoutes);
router.use('/shipping-requests', shippingRequestsRoutes);
router.use('/cities', citiesRoutes);
router.use('/shipping-methods', shippingMethodsRoutes);
router.use('/users', usersRoutes);
router.use('/contact', contactRoutes);
router.use('/payments', paymentsRoutes);

// 404 handler for API routes
router.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
    messageAr: 'نقطة نهاية API غير موجودة',
  });
});

module.exports = router;