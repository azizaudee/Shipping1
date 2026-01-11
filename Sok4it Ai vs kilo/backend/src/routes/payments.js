const express = require('express');
const router = express.Router();
const { ShippingRequest } = require('../models');
const { uuidParamValidator } = require('../middleware/validators');

// PayPal SDK would be imported here in production
// const paypal = require('@paypal/checkout-server-sdk');

/**
 * PayPal Environment Configuration
 * In production, use paypal.core.LiveEnvironment
 */
const getPayPalClient = () => {
  // This is a placeholder for PayPal SDK initialization
  // In production, you would use:
  // const environment = process.env.PAYPAL_MODE === 'live'
  //   ? new paypal.core.LiveEnvironment(process.env.PAYPAL_CLIENT_ID, process.env.PAYPAL_CLIENT_SECRET)
  //   : new paypal.core.SandboxEnvironment(process.env.PAYPAL_CLIENT_ID, process.env.PAYPAL_CLIENT_SECRET);
  // return new paypal.core.PayPalHttpClient(environment);
  return null;
};

/**
 * @route   POST /api/payments/create-order
 * @desc    Create PayPal order for shipping request
 * @access  Public
 */
router.post('/create-order', async (req, res) => {
  try {
    const { shippingRequestId } = req.body;

    if (!shippingRequestId) {
      return res.status(400).json({
        success: false,
        message: 'Shipping request ID is required',
        messageAr: 'معرف طلب الشحن مطلوب',
      });
    }

    // Find the shipping request
    const shippingRequest = await ShippingRequest.findByPk(shippingRequestId);

    if (!shippingRequest) {
      return res.status(404).json({
        success: false,
        message: 'Shipping request not found',
        messageAr: 'طلب الشحن غير موجود',
      });
    }

    if (shippingRequest.paymentStatus === 'paid') {
      return res.status(400).json({
        success: false,
        message: 'This order has already been paid',
        messageAr: 'تم دفع هذا الطلب بالفعل',
      });
    }

    // In production, create PayPal order here
    // const request = new paypal.orders.OrdersCreateRequest();
    // request.prefer("return=representation");
    // request.requestBody({
    //   intent: 'CAPTURE',
    //   purchase_units: [{
    //     amount: {
    //       currency_code: 'USD',
    //       value: shippingRequest.price.toString(),
    //     },
    //     description: `SARS Shipping - ${shippingRequest.trackingNumber}`,
    //   }],
    // });
    // const order = await client.execute(request);

    // For demo purposes, return a mock order ID
    const mockOrderId = `PAYPAL-${Date.now()}-${Math.random().toString(36).substring(7)}`;

    res.json({
      success: true,
      data: {
        orderId: mockOrderId,
        amount: shippingRequest.price,
        currency: 'USD',
      },
    });
  } catch (error) {
    console.error('Create PayPal order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create payment order',
      messageAr: 'فشل إنشاء طلب الدفع',
    });
  }
});

/**
 * @route   POST /api/payments/capture-order
 * @desc    Capture PayPal payment
 * @access  Public
 */
router.post('/capture-order', async (req, res) => {
  try {
    const { orderId, shippingRequestId } = req.body;

    if (!orderId || !shippingRequestId) {
      return res.status(400).json({
        success: false,
        message: 'Order ID and shipping request ID are required',
        messageAr: 'معرف الطلب ومعرف طلب الشحن مطلوبان',
      });
    }

    // Find the shipping request
    const shippingRequest = await ShippingRequest.findByPk(shippingRequestId);

    if (!shippingRequest) {
      return res.status(404).json({
        success: false,
        message: 'Shipping request not found',
        messageAr: 'طلب الشحن غير موجود',
      });
    }

    // In production, capture PayPal payment here
    // const request = new paypal.orders.OrdersCaptureRequest(orderId);
    // request.requestBody({});
    // const capture = await client.execute(request);

    // Update shipping request with payment info
    await shippingRequest.update({
      paymentMethod: 'paypal',
      paymentStatus: 'paid',
      paypalTransactionId: orderId,
    });

    res.json({
      success: true,
      message: 'Payment captured successfully',
      messageAr: 'تم الدفع بنجاح',
      data: {
        transactionId: orderId,
        status: 'paid',
      },
    });
  } catch (error) {
    console.error('Capture PayPal order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to capture payment',
      messageAr: 'فشل تأكيد الدفع',
    });
  }
});

/**
 * @route   POST /api/payments/cash-on-delivery
 * @desc    Set payment method to cash on delivery
 * @access  Public
 */
router.post('/cash-on-delivery', async (req, res) => {
  try {
    const { shippingRequestId } = req.body;

    if (!shippingRequestId) {
      return res.status(400).json({
        success: false,
        message: 'Shipping request ID is required',
        messageAr: 'معرف طلب الشحن مطلوب',
      });
    }

    // Find the shipping request
    const shippingRequest = await ShippingRequest.findByPk(shippingRequestId);

    if (!shippingRequest) {
      return res.status(404).json({
        success: false,
        message: 'Shipping request not found',
        messageAr: 'طلب الشحن غير موجود',
      });
    }

    if (shippingRequest.paymentStatus === 'paid') {
      return res.status(400).json({
        success: false,
        message: 'This order has already been paid',
        messageAr: 'تم دفع هذا الطلب بالفعل',
      });
    }

    // Update shipping request with cash on delivery
    await shippingRequest.update({
      paymentMethod: 'cash',
      paymentStatus: 'pending',
    });

    res.json({
      success: true,
      message: 'Cash on delivery selected',
      messageAr: 'تم اختيار الدفع عند الاستلام',
      data: {
        paymentMethod: 'cash',
        status: 'pending',
      },
    });
  } catch (error) {
    console.error('Cash on delivery error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to set payment method',
      messageAr: 'فشل تحديد طريقة الدفع',
    });
  }
});

/**
 * @route   GET /api/payments/config
 * @desc    Get PayPal client ID for frontend
 * @access  Public
 */
router.get('/config', (req, res) => {
  res.json({
    success: true,
    data: {
      clientId: process.env.PAYPAL_CLIENT_ID || 'sb', // 'sb' for sandbox
      currency: 'USD',
    },
  });
});

module.exports = router;