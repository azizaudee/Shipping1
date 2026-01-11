const express = require('express');
const router = express.Router();
const { ShippingMethod } = require('../models');
const { authenticate, isAdmin } = require('../middleware/auth');
const { 
  createShippingMethodValidator, 
  updateShippingMethodValidator,
  uuidParamValidator 
} = require('../middleware/validators');

/**
 * @route   GET /api/shipping-methods
 * @desc    Get all shipping methods (public)
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    const { active } = req.query;
    
    const where = {};
    if (active === 'true') {
      where.isActive = true;
    }

    const methods = await ShippingMethod.findAll({
      where,
      order: [['sortOrder', 'ASC'], ['nameAr', 'ASC']],
    });

    res.json({
      success: true,
      data: { methods },
    });
  } catch (error) {
    console.error('Get shipping methods error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   GET /api/shipping-methods/:id
 * @desc    Get single shipping method
 * @access  Public
 */
router.get('/:id', uuidParamValidator, async (req, res) => {
  try {
    const { id } = req.params;

    const method = await ShippingMethod.findByPk(id);

    if (!method) {
      return res.status(404).json({
        success: false,
        message: 'Shipping method not found',
        messageAr: 'طريقة الشحن غير موجودة',
      });
    }

    res.json({
      success: true,
      data: { method },
    });
  } catch (error) {
    console.error('Get shipping method error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   POST /api/shipping-methods
 * @desc    Create a new shipping method
 * @access  Private/Admin
 */
router.post('/', authenticate, isAdmin, createShippingMethodValidator, async (req, res) => {
  try {
    const { 
      nameAr, 
      nameEn, 
      descriptionAr, 
      descriptionEn, 
      price, 
      estimatedDays,
      icon,
      isActive, 
      sortOrder 
    } = req.body;

    const method = await ShippingMethod.create({
      nameAr,
      nameEn,
      descriptionAr,
      descriptionEn,
      price,
      estimatedDays,
      icon,
      isActive: isActive !== undefined ? isActive : true,
      sortOrder: sortOrder || 0,
    });

    res.status(201).json({
      success: true,
      message: 'Shipping method created successfully',
      messageAr: 'تم إنشاء طريقة الشحن بنجاح',
      data: { method },
    });
  } catch (error) {
    console.error('Create shipping method error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   PUT /api/shipping-methods/:id
 * @desc    Update a shipping method
 * @access  Private/Admin
 */
router.put('/:id', authenticate, isAdmin, updateShippingMethodValidator, async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      nameAr, 
      nameEn, 
      descriptionAr, 
      descriptionEn, 
      price, 
      estimatedDays,
      icon,
      isActive, 
      sortOrder 
    } = req.body;

    const method = await ShippingMethod.findByPk(id);

    if (!method) {
      return res.status(404).json({
        success: false,
        message: 'Shipping method not found',
        messageAr: 'طريقة الشحن غير موجودة',
      });
    }

    const updates = {};
    if (nameAr !== undefined) updates.nameAr = nameAr;
    if (nameEn !== undefined) updates.nameEn = nameEn;
    if (descriptionAr !== undefined) updates.descriptionAr = descriptionAr;
    if (descriptionEn !== undefined) updates.descriptionEn = descriptionEn;
    if (price !== undefined) updates.price = price;
    if (estimatedDays !== undefined) updates.estimatedDays = estimatedDays;
    if (icon !== undefined) updates.icon = icon;
    if (isActive !== undefined) updates.isActive = isActive;
    if (sortOrder !== undefined) updates.sortOrder = sortOrder;

    await method.update(updates);

    res.json({
      success: true,
      message: 'Shipping method updated successfully',
      messageAr: 'تم تحديث طريقة الشحن بنجاح',
      data: { method },
    });
  } catch (error) {
    console.error('Update shipping method error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   DELETE /api/shipping-methods/:id
 * @desc    Delete a shipping method
 * @access  Private/Admin
 */
router.delete('/:id', authenticate, isAdmin, uuidParamValidator, async (req, res) => {
  try {
    const { id } = req.params;

    const method = await ShippingMethod.findByPk(id);

    if (!method) {
      return res.status(404).json({
        success: false,
        message: 'Shipping method not found',
        messageAr: 'طريقة الشحن غير موجودة',
      });
    }

    await method.destroy();

    res.json({
      success: true,
      message: 'Shipping method deleted successfully',
      messageAr: 'تم حذف طريقة الشحن بنجاح',
    });
  } catch (error) {
    console.error('Delete shipping method error:', error);
    
    // Check if it's a foreign key constraint error
    if (error.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete shipping method. It is being used in shipping requests.',
        messageAr: 'لا يمكن حذف طريقة الشحن. يتم استخدامها في طلبات الشحن.',
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

module.exports = router;