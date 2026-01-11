const express = require('express');
const router = express.Router();
const { City } = require('../models');
const { authenticate, isAdmin } = require('../middleware/auth');
const { 
  createCityValidator, 
  updateCityValidator,
  uuidParamValidator 
} = require('../middleware/validators');

/**
 * @route   GET /api/cities
 * @desc    Get all cities (public)
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    const { active } = req.query;
    
    const where = {};
    if (active === 'true') {
      where.isActive = true;
    }

    const cities = await City.findAll({
      where,
      order: [['sortOrder', 'ASC'], ['nameAr', 'ASC']],
    });

    res.json({
      success: true,
      data: { cities },
    });
  } catch (error) {
    console.error('Get cities error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   GET /api/cities/:id
 * @desc    Get single city
 * @access  Public
 */
router.get('/:id', uuidParamValidator, async (req, res) => {
  try {
    const { id } = req.params;

    const city = await City.findByPk(id);

    if (!city) {
      return res.status(404).json({
        success: false,
        message: 'City not found',
        messageAr: 'المدينة غير موجودة',
      });
    }

    res.json({
      success: true,
      data: { city },
    });
  } catch (error) {
    console.error('Get city error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   POST /api/cities
 * @desc    Create a new city
 * @access  Private/Admin
 */
router.post('/', authenticate, isAdmin, createCityValidator, async (req, res) => {
  try {
    const { nameAr, nameEn, governorate, isActive, sortOrder } = req.body;

    const city = await City.create({
      nameAr,
      nameEn,
      governorate,
      isActive: isActive !== undefined ? isActive : true,
      sortOrder: sortOrder || 0,
    });

    res.status(201).json({
      success: true,
      message: 'City created successfully',
      messageAr: 'تم إنشاء المدينة بنجاح',
      data: { city },
    });
  } catch (error) {
    console.error('Create city error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   PUT /api/cities/:id
 * @desc    Update a city
 * @access  Private/Admin
 */
router.put('/:id', authenticate, isAdmin, updateCityValidator, async (req, res) => {
  try {
    const { id } = req.params;
    const { nameAr, nameEn, governorate, isActive, sortOrder } = req.body;

    const city = await City.findByPk(id);

    if (!city) {
      return res.status(404).json({
        success: false,
        message: 'City not found',
        messageAr: 'المدينة غير موجودة',
      });
    }

    const updates = {};
    if (nameAr !== undefined) updates.nameAr = nameAr;
    if (nameEn !== undefined) updates.nameEn = nameEn;
    if (governorate !== undefined) updates.governorate = governorate;
    if (isActive !== undefined) updates.isActive = isActive;
    if (sortOrder !== undefined) updates.sortOrder = sortOrder;

    await city.update(updates);

    res.json({
      success: true,
      message: 'City updated successfully',
      messageAr: 'تم تحديث المدينة بنجاح',
      data: { city },
    });
  } catch (error) {
    console.error('Update city error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   DELETE /api/cities/:id
 * @desc    Delete a city
 * @access  Private/Admin
 */
router.delete('/:id', authenticate, isAdmin, uuidParamValidator, async (req, res) => {
  try {
    const { id } = req.params;

    const city = await City.findByPk(id);

    if (!city) {
      return res.status(404).json({
        success: false,
        message: 'City not found',
        messageAr: 'المدينة غير موجودة',
      });
    }

    await city.destroy();

    res.json({
      success: true,
      message: 'City deleted successfully',
      messageAr: 'تم حذف المدينة بنجاح',
    });
  } catch (error) {
    console.error('Delete city error:', error);
    
    // Check if it's a foreign key constraint error
    if (error.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete city. It is being used in shipping requests.',
        messageAr: 'لا يمكن حذف المدينة. يتم استخدامها في طلبات الشحن.',
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   POST /api/cities/bulk
 * @desc    Create multiple cities at once
 * @access  Private/Admin
 */
router.post('/bulk', authenticate, isAdmin, async (req, res) => {
  try {
    const { cities } = req.body;

    if (!Array.isArray(cities) || cities.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cities array is required',
        messageAr: 'مصفوفة المدن مطلوبة',
      });
    }

    const createdCities = await City.bulkCreate(cities, {
      validate: true,
    });

    res.status(201).json({
      success: true,
      message: `${createdCities.length} cities created successfully`,
      messageAr: `تم إنشاء ${createdCities.length} مدينة بنجاح`,
      data: { cities: createdCities },
    });
  } catch (error) {
    console.error('Bulk create cities error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

module.exports = router;