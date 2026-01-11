const express = require('express');
const router = express.Router();
const { User, ShippingRequest } = require('../models');
const { authenticate, isAdmin } = require('../middleware/auth');
const { uuidParamValidator, paginationValidator } = require('../middleware/validators');
const { Op } = require('sequelize');

/**
 * @route   GET /api/users
 * @desc    Get all users (admin only)
 * @access  Private/Admin
 */
router.get('/', authenticate, isAdmin, paginationValidator, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      role,
      search,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = req.query;

    const offset = (page - 1) * limit;

    // Build where clause
    const where = {};

    if (role) {
      where.role = role;
    }

    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const { count, rows } = await User.findAndCountAll({
      where,
      attributes: { exclude: ['password'] },
      order: [[sortBy, sortOrder.toUpperCase()]],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.json({
      success: true,
      data: {
        users: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit),
        },
      },
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   GET /api/users/employees
 * @desc    Get all employees (for assignment dropdown)
 * @access  Private/Admin
 */
router.get('/employees', authenticate, isAdmin, async (req, res) => {
  try {
    const employees = await User.findAll({
      where: {
        role: 'employee',
        isActive: true,
      },
      attributes: ['id', 'name', 'email', 'phone'],
      order: [['name', 'ASC']],
    });

    res.json({
      success: true,
      data: { employees },
    });
  } catch (error) {
    console.error('Get employees error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   GET /api/users/:id
 * @desc    Get single user
 * @access  Private/Admin
 */
router.get('/:id', authenticate, isAdmin, uuidParamValidator, async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, {
      attributes: { exclude: ['password'] },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
        messageAr: 'المستخدم غير موجود',
      });
    }

    // Get user's assigned requests count
    const assignedRequestsCount = await ShippingRequest.count({
      where: { assignedEmployeeId: id },
    });

    const completedRequestsCount = await ShippingRequest.count({
      where: { 
        assignedEmployeeId: id,
        status: 'delivered',
      },
    });

    res.json({
      success: true,
      data: { 
        user,
        stats: {
          assignedRequests: assignedRequestsCount,
          completedRequests: completedRequestsCount,
        },
      },
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   PUT /api/users/:id
 * @desc    Update user
 * @access  Private/Admin
 */
router.put('/:id', authenticate, isAdmin, uuidParamValidator, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, role, isActive } = req.body;

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
        messageAr: 'المستخدم غير موجود',
      });
    }

    // Prevent admin from demoting themselves
    if (user.id === req.user.id && role && role !== 'admin') {
      return res.status(400).json({
        success: false,
        message: 'You cannot change your own role',
        messageAr: 'لا يمكنك تغيير دورك الخاص',
      });
    }

    // Check if email is being changed and if it's already taken
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Email is already in use',
          messageAr: 'البريد الإلكتروني مستخدم بالفعل',
        });
      }
    }

    const updates = {};
    if (name !== undefined) updates.name = name;
    if (email !== undefined) updates.email = email;
    if (phone !== undefined) updates.phone = phone;
    if (role !== undefined) updates.role = role;
    if (isActive !== undefined) updates.isActive = isActive;

    await user.update(updates);

    res.json({
      success: true,
      message: 'User updated successfully',
      messageAr: 'تم تحديث المستخدم بنجاح',
      data: { user: user.toJSON() },
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   PUT /api/users/:id/password
 * @desc    Reset user password (admin)
 * @access  Private/Admin
 */
router.put('/:id/password', authenticate, isAdmin, uuidParamValidator, async (req, res) => {
  try {
    const { id } = req.params;
    const { newPassword } = req.body;

    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters',
        messageAr: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل',
      });
    }

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
        messageAr: 'المستخدم غير موجود',
      });
    }

    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Password reset successfully',
      messageAr: 'تم إعادة تعيين كلمة المرور بنجاح',
    });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user
 * @access  Private/Admin
 */
router.delete('/:id', authenticate, isAdmin, uuidParamValidator, async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent admin from deleting themselves
    if (id === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot delete your own account',
        messageAr: 'لا يمكنك حذف حسابك الخاص',
      });
    }

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
        messageAr: 'المستخدم غير موجود',
      });
    }

    // Check if user has assigned requests
    const assignedRequests = await ShippingRequest.count({
      where: { assignedEmployeeId: id },
    });

    if (assignedRequests > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete user with assigned shipping requests. Please reassign them first.',
        messageAr: 'لا يمكن حذف المستخدم مع طلبات شحن معينة. يرجى إعادة تعيينها أولاً.',
      });
    }

    await user.destroy();

    res.json({
      success: true,
      message: 'User deleted successfully',
      messageAr: 'تم حذف المستخدم بنجاح',
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      messageAr: 'خطأ في الخادم',
    });
  }
});

module.exports = router;