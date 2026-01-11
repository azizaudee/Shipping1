const express = require('express');
const router = express.Router();
const { ShippingRequest, City, ShippingMethod, User } = require('../models');
const { authenticate, isAdmin, isEmployee } = require('../middleware/auth');
const { 
  createShippingRequestValidator, 
  updateShippingRequestValidator,
  uuidParamValidator,
  paginationValidator 
} = require('../middleware/validators');
const emailService = require('../services/emailService');
const { Op } = require('sequelize');

/**
 * @route   POST /api/shipping-requests
 * @desc    Create a new shipping request (public)
 * @access  Public
 */
router.post('/', createShippingRequestValidator, async (req, res) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      pickupCityId,
      destinationCityId,
      shippingMethodId,
      description,
      pickupAddress,
      destinationAddress,
      weight,
    } = req.body;

    // Verify cities exist
    const pickupCity = await City.findByPk(pickupCityId);
    const destinationCity = await City.findByPk(destinationCityId);
    const shippingMethod = await ShippingMethod.findByPk(shippingMethodId);

    if (!pickupCity || !pickupCity.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Invalid pickup city',
        messageAr: 'مدينة الاستلام غير صالحة',
      });
    }

    if (!destinationCity || !destinationCity.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Invalid destination city',
        messageAr: 'مدينة التسليم غير صالحة',
      });
    }

    if (!shippingMethod || !shippingMethod.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Invalid shipping method',
        messageAr: 'طريقة الشحن غير صالحة',
      });
    }

    // Create shipping request
    const shippingRequest = await ShippingRequest.create({
      customerName,
      customerEmail,
      customerPhone,
      pickupCityId,
      destinationCityId,
      shippingMethodId,
      description,
      pickupAddress,
      destinationAddress,
      weight,
      price: shippingMethod.price,
      status: 'pending',
    });

    // Fetch the complete request with associations
    const completeRequest = await ShippingRequest.findByPk(shippingRequest.id, {
      include: [
        { model: City, as: 'pickupCity' },
        { model: City, as: 'destinationCity' },
        { model: ShippingMethod, as: 'shippingMethod' },
      ],
    });

    // Send emails
    const emailData = {
      trackingNumber: completeRequest.trackingNumber,
      customerName: completeRequest.customerName,
      customerEmail: completeRequest.customerEmail,
      customerPhone: completeRequest.customerPhone,
      pickupCity: completeRequest.pickupCity.nameAr,
      destinationCity: completeRequest.destinationCity.nameAr,
      shippingMethod: completeRequest.shippingMethod.nameAr,
      description: completeRequest.description,
    };

    // Send customer confirmation email
    emailService.sendCustomerConfirmation(customerEmail, emailData, 'ar');

    // Send admin notification email
    emailService.sendAdminNotification(emailData);

    res.status(201).json({
      success: true,
      message: 'Shipping request created successfully',
      messageAr: 'تم إنشاء طلب الشحن بنجاح',
      data: {
        request: completeRequest,
        trackingNumber: completeRequest.trackingNumber,
      },
    });
  } catch (error) {
    console.error('Create shipping request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating shipping request',
      messageAr: 'خطأ في الخادم أثناء إنشاء طلب الشحن',
    });
  }
});

/**
 * @route   GET /api/shipping-requests/track/:trackingNumber
 * @desc    Track a shipping request by tracking number (public)
 * @access  Public
 */
router.get('/track/:trackingNumber', async (req, res) => {
  try {
    const { trackingNumber } = req.params;

    const request = await ShippingRequest.findOne({
      where: { trackingNumber },
      include: [
        { model: City, as: 'pickupCity', attributes: ['id', 'nameAr', 'nameEn'] },
        { model: City, as: 'destinationCity', attributes: ['id', 'nameAr', 'nameEn'] },
        { model: ShippingMethod, as: 'shippingMethod', attributes: ['id', 'nameAr', 'nameEn'] },
      ],
      attributes: [
        'id',
        'trackingNumber',
        'customerName',
        'status',
        'createdAt',
        'estimatedDelivery',
        'deliveredAt',
      ],
    });

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Shipping request not found',
        messageAr: 'طلب الشحن غير موجود',
      });
    }

    res.json({
      success: true,
      data: { request },
    });
  } catch (error) {
    console.error('Track shipping request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   GET /api/shipping-requests
 * @desc    Get all shipping requests (admin/employee)
 * @access  Private
 */
router.get('/', authenticate, isEmployee, paginationValidator, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
      search,
    } = req.query;

    const offset = (page - 1) * limit;

    // Build where clause
    const where = {};

    // If employee, only show assigned requests
    if (req.user.role === 'employee') {
      where.assignedEmployeeId = req.user.id;
    }

    if (status) {
      where.status = status;
    }

    if (search) {
      where[Op.or] = [
        { trackingNumber: { [Op.iLike]: `%${search}%` } },
        { customerName: { [Op.iLike]: `%${search}%` } },
        { customerEmail: { [Op.iLike]: `%${search}%` } },
        { customerPhone: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const { count, rows } = await ShippingRequest.findAndCountAll({
      where,
      include: [
        { model: City, as: 'pickupCity' },
        { model: City, as: 'destinationCity' },
        { model: ShippingMethod, as: 'shippingMethod' },
        { model: User, as: 'assignedEmployee', attributes: ['id', 'name', 'email'] },
      ],
      order: [[sortBy, sortOrder.toUpperCase()]],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.json({
      success: true,
      data: {
        requests: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit),
        },
      },
    });
  } catch (error) {
    console.error('Get shipping requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   GET /api/shipping-requests/:id
 * @desc    Get single shipping request
 * @access  Private
 */
router.get('/:id', authenticate, isEmployee, uuidParamValidator, async (req, res) => {
  try {
    const { id } = req.params;

    const request = await ShippingRequest.findByPk(id, {
      include: [
        { model: City, as: 'pickupCity' },
        { model: City, as: 'destinationCity' },
        { model: ShippingMethod, as: 'shippingMethod' },
        { model: User, as: 'assignedEmployee', attributes: ['id', 'name', 'email', 'phone'] },
      ],
    });

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Shipping request not found',
        messageAr: 'طلب الشحن غير موجود',
      });
    }

    // If employee, check if assigned to them
    if (req.user.role === 'employee' && request.assignedEmployeeId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
        messageAr: 'تم رفض الوصول',
      });
    }

    res.json({
      success: true,
      data: { request },
    });
  } catch (error) {
    console.error('Get shipping request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   PUT /api/shipping-requests/:id
 * @desc    Update shipping request
 * @access  Private/Admin
 */
router.put('/:id', authenticate, isEmployee, updateShippingRequestValidator, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, assignedEmployeeId, notes, estimatedDelivery } = req.body;

    const request = await ShippingRequest.findByPk(id, {
      include: [
        { model: City, as: 'pickupCity' },
        { model: City, as: 'destinationCity' },
        { model: ShippingMethod, as: 'shippingMethod' },
      ],
    });

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Shipping request not found',
        messageAr: 'طلب الشحن غير موجود',
      });
    }

    // If employee, only allow status update for assigned requests
    if (req.user.role === 'employee') {
      if (request.assignedEmployeeId !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'Access denied',
          messageAr: 'تم رفض الوصول',
        });
      }
      // Employees can only update status
      if (assignedEmployeeId) {
        return res.status(403).json({
          success: false,
          message: 'Only admins can assign employees',
          messageAr: 'فقط المسؤولين يمكنهم تعيين الموظفين',
        });
      }
    }

    const updates = {};
    const previousAssignedEmployee = request.assignedEmployeeId;

    if (status) {
      updates.status = status;
      if (status === 'delivered') {
        updates.deliveredAt = new Date();
      }
    }

    if (assignedEmployeeId && req.user.role === 'admin') {
      // Verify employee exists
      const employee = await User.findByPk(assignedEmployeeId);
      if (!employee || !employee.isActive) {
        return res.status(400).json({
          success: false,
          message: 'Invalid employee',
          messageAr: 'الموظف غير صالح',
        });
      }
      updates.assignedEmployeeId = assignedEmployeeId;
      updates.status = 'assigned';
    }

    if (notes !== undefined) updates.notes = notes;
    if (estimatedDelivery) updates.estimatedDelivery = estimatedDelivery;

    await request.update(updates);

    // If employee was assigned, send notification email
    if (assignedEmployeeId && assignedEmployeeId !== previousAssignedEmployee) {
      const employee = await User.findByPk(assignedEmployeeId);
      if (employee && employee.email) {
        emailService.sendEmployeeAssignment(employee.email, {
          employeeName: employee.name,
          trackingNumber: request.trackingNumber,
          customerName: request.customerName,
          customerPhone: request.customerPhone,
          pickupCity: request.pickupCity.nameAr,
          destinationCity: request.destinationCity.nameAr,
          pickupAddress: request.pickupAddress,
          destinationAddress: request.destinationAddress,
          description: request.description,
        });
      }
    }

    // Fetch updated request
    const updatedRequest = await ShippingRequest.findByPk(id, {
      include: [
        { model: City, as: 'pickupCity' },
        { model: City, as: 'destinationCity' },
        { model: ShippingMethod, as: 'shippingMethod' },
        { model: User, as: 'assignedEmployee', attributes: ['id', 'name', 'email'] },
      ],
    });

    res.json({
      success: true,
      message: 'Shipping request updated successfully',
      messageAr: 'تم تحديث طلب الشحن بنجاح',
      data: { request: updatedRequest },
    });
  } catch (error) {
    console.error('Update shipping request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   DELETE /api/shipping-requests/:id
 * @desc    Delete shipping request
 * @access  Private/Admin
 */
router.delete('/:id', authenticate, isAdmin, uuidParamValidator, async (req, res) => {
  try {
    const { id } = req.params;

    const request = await ShippingRequest.findByPk(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Shipping request not found',
        messageAr: 'طلب الشحن غير موجود',
      });
    }

    await request.destroy();

    res.json({
      success: true,
      message: 'Shipping request deleted successfully',
      messageAr: 'تم حذف طلب الشحن بنجاح',
    });
  } catch (error) {
    console.error('Delete shipping request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   GET /api/shipping-requests/stats/overview
 * @desc    Get shipping statistics (admin)
 * @access  Private/Admin
 */
router.get('/stats/overview', authenticate, isAdmin, async (req, res) => {
  try {
    const totalRequests = await ShippingRequest.count();
    const pendingRequests = await ShippingRequest.count({ where: { status: 'pending' } });
    const assignedRequests = await ShippingRequest.count({ where: { status: 'assigned' } });
    const inTransitRequests = await ShippingRequest.count({ where: { status: 'in_transit' } });
    const deliveredRequests = await ShippingRequest.count({ where: { status: 'delivered' } });
    const cancelledRequests = await ShippingRequest.count({ where: { status: 'cancelled' } });

    // Get today's requests
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayRequests = await ShippingRequest.count({
      where: {
        createdAt: { [Op.gte]: today },
      },
    });

    // Get this month's requests
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const monthRequests = await ShippingRequest.count({
      where: {
        createdAt: { [Op.gte]: firstDayOfMonth },
      },
    });

    res.json({
      success: true,
      data: {
        stats: {
          total: totalRequests,
          pending: pendingRequests,
          assigned: assignedRequests,
          inTransit: inTransitRequests,
          delivered: deliveredRequests,
          cancelled: cancelledRequests,
          today: todayRequests,
          thisMonth: monthRequests,
        },
      },
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

module.exports = router;