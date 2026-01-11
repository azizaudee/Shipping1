const { body, param, query, validationResult } = require('express-validator');

// Handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      messageAr: 'فشل التحقق من البيانات',
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

// Auth validators
const loginValidator = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address | يرجى إدخال بريد إلكتروني صالح')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required | كلمة المرور مطلوبة'),
  handleValidationErrors,
];

const registerValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required | الاسم مطلوب')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters | يجب أن يكون الاسم بين 2 و 100 حرف'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address | يرجى إدخال بريد إلكتروني صالح')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters | يجب أن تكون كلمة المرور 6 أحرف على الأقل'),
  body('phone')
    .optional()
    .trim()
    .matches(/^[\d\s\-\+\(\)]+$/)
    .withMessage('Please provide a valid phone number | يرجى إدخال رقم هاتف صالح'),
  handleValidationErrors,
];

// Shipping request validators
const createShippingRequestValidator = [
  body('customerName')
    .trim()
    .notEmpty()
    .withMessage('Customer name is required | اسم العميل مطلوب')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters | يجب أن يكون الاسم بين 2 و 100 حرف'),
  body('customerEmail')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address | يرجى إدخال بريد إلكتروني صالح')
    .normalizeEmail(),
  body('customerPhone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required | رقم الهاتف مطلوب')
    .matches(/^[\d\s\-\+\(\)]+$/)
    .withMessage('Please provide a valid phone number | يرجى إدخال رقم هاتف صالح'),
  body('pickupCityId')
    .notEmpty()
    .withMessage('Pickup city is required | مدينة الاستلام مطلوبة')
    .isUUID()
    .withMessage('Invalid pickup city | مدينة الاستلام غير صالحة'),
  body('destinationCityId')
    .notEmpty()
    .withMessage('Destination city is required | مدينة التسليم مطلوبة')
    .isUUID()
    .withMessage('Invalid destination city | مدينة التسليم غير صالحة'),
  body('shippingMethodId')
    .notEmpty()
    .withMessage('Shipping method is required | طريقة الشحن مطلوبة')
    .isUUID()
    .withMessage('Invalid shipping method | طريقة الشحن غير صالحة'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be less than 1000 characters | يجب أن يكون الوصف أقل من 1000 حرف'),
  body('pickupAddress')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Address must be less than 500 characters | يجب أن يكون العنوان أقل من 500 حرف'),
  body('destinationAddress')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Address must be less than 500 characters | يجب أن يكون العنوان أقل من 500 حرف'),
  handleValidationErrors,
];

const updateShippingRequestValidator = [
  param('id')
    .isUUID()
    .withMessage('Invalid request ID | معرف الطلب غير صالح'),
  body('status')
    .optional()
    .isIn(['pending', 'confirmed', 'assigned', 'picked_up', 'in_transit', 'delivered', 'cancelled'])
    .withMessage('Invalid status | الحالة غير صالحة'),
  body('assignedEmployeeId')
    .optional()
    .isUUID()
    .withMessage('Invalid employee ID | معرف الموظف غير صالح'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Notes must be less than 1000 characters | يجب أن تكون الملاحظات أقل من 1000 حرف'),
  handleValidationErrors,
];

// City validators
const createCityValidator = [
  body('nameAr')
    .trim()
    .notEmpty()
    .withMessage('Arabic name is required | الاسم بالعربية مطلوب')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters | يجب أن يكون الاسم بين 2 و 100 حرف'),
  body('nameEn')
    .trim()
    .notEmpty()
    .withMessage('English name is required | الاسم بالإنجليزية مطلوب')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters | يجب أن يكون الاسم بين 2 و 100 حرف'),
  body('governorate')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Governorate must be less than 100 characters'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean'),
  handleValidationErrors,
];

const updateCityValidator = [
  param('id')
    .isUUID()
    .withMessage('Invalid city ID | معرف المدينة غير صالح'),
  body('nameAr')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters | يجب أن يكون الاسم بين 2 و 100 حرف'),
  body('nameEn')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters | يجب أن يكون الاسم بين 2 و 100 حرف'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean'),
  handleValidationErrors,
];

// Shipping method validators
const createShippingMethodValidator = [
  body('nameAr')
    .trim()
    .notEmpty()
    .withMessage('Arabic name is required | الاسم بالعربية مطلوب')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('nameEn')
    .trim()
    .notEmpty()
    .withMessage('English name is required | الاسم بالإنجليزية مطلوب')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('price')
    .notEmpty()
    .withMessage('Price is required | السعر مطلوب')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number | يجب أن يكون السعر رقماً موجباً'),
  body('descriptionAr')
    .optional()
    .trim(),
  body('descriptionEn')
    .optional()
    .trim(),
  body('estimatedDays')
    .optional()
    .trim(),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean'),
  handleValidationErrors,
];

const updateShippingMethodValidator = [
  param('id')
    .isUUID()
    .withMessage('Invalid shipping method ID | معرف طريقة الشحن غير صالح'),
  body('nameAr')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('nameEn')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number | يجب أن يكون السعر رقماً موجباً'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean'),
  handleValidationErrors,
];

// Contact form validator
const contactFormValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required | الاسم مطلوب')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address | يرجى إدخال بريد إلكتروني صالح')
    .normalizeEmail(),
  body('phone')
    .optional()
    .trim()
    .matches(/^[\d\s\-\+\(\)]+$/)
    .withMessage('Please provide a valid phone number | يرجى إدخال رقم هاتف صالح'),
  body('subject')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Subject must be less than 200 characters'),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required | الرسالة مطلوبة')
    .isLength({ min: 10, max: 2000 })
    .withMessage('Message must be between 10 and 2000 characters | يجب أن تكون الرسالة بين 10 و 2000 حرف'),
  handleValidationErrors,
];

// UUID param validator
const uuidParamValidator = [
  param('id')
    .isUUID()
    .withMessage('Invalid ID format | صيغة المعرف غير صالحة'),
  handleValidationErrors,
];

// Pagination query validator
const paginationValidator = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  query('sortBy')
    .optional()
    .isString(),
  query('sortOrder')
    .optional()
    .isIn(['ASC', 'DESC', 'asc', 'desc'])
    .withMessage('Sort order must be ASC or DESC'),
  handleValidationErrors,
];

module.exports = {
  handleValidationErrors,
  loginValidator,
  registerValidator,
  createShippingRequestValidator,
  updateShippingRequestValidator,
  createCityValidator,
  updateCityValidator,
  createShippingMethodValidator,
  updateShippingMethodValidator,
  contactFormValidator,
  uuidParamValidator,
  paginationValidator,
};