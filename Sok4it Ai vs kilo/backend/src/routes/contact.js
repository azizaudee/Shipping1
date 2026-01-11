const express = require('express');
const router = express.Router();
const { contactFormValidator } = require('../middleware/validators');
const emailService = require('../services/emailService');

/**
 * @route   POST /api/contact
 * @desc    Submit contact form
 * @access  Public
 */
router.post('/', contactFormValidator, async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Send email to admin
    const result = await emailService.sendContactForm({
      name,
      email,
      phone,
      subject,
      message,
    });

    if (!result.success) {
      console.error('Failed to send contact email:', result.error);
      // Still return success to user even if email fails
      // The message is logged and can be retrieved from logs
    }

    res.json({
      success: true,
      message: 'Your message has been sent successfully. We will contact you soon.',
      messageAr: 'تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.',
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again later.',
      messageAr: 'فشل إرسال الرسالة. يرجى المحاولة مرة أخرى لاحقاً.',
    });
  }
});

module.exports = router;