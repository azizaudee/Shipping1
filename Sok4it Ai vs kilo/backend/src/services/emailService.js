const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
};

// Email templates
const templates = {
  // Customer confirmation email (Arabic/English)
  customerConfirmation: (data, lang = 'ar') => {
    const isArabic = lang === 'ar';
    return {
      subject: isArabic 
        ? `تأكيد طلب الشحن - ${data.trackingNumber}` 
        : `Shipping Request Confirmation - ${data.trackingNumber}`,
      html: isArabic ? `
        <div dir="rtl" style="font-family: 'Segoe UI', Tahoma, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #1a5f2a 0%, #2d8a3e 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">SARS</h1>
            <p style="color: #e8f5e9; margin: 10px 0 0 0;">شحن سريع وآمن داخل سوريا</p>
          </div>
          
          <div style="background: #ffffff; padding: 30px; border: 1px solid #e0e0e0; border-top: none;">
            <h2 style="color: #1a5f2a; margin-top: 0;">مرحباً ${data.customerName}!</h2>
            <p style="color: #333; line-height: 1.8;">شكراً لاختيارك SARS. تم استلام طلب الشحن الخاص بك بنجاح.</p>
            
            <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #1a5f2a; margin-top: 0;">تفاصيل الطلب:</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #666;">رقم التتبع:</td>
                  <td style="padding: 8px 0; color: #1a5f2a; font-weight: bold;">${data.trackingNumber}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666;">من:</td>
                  <td style="padding: 8px 0; color: #333;">${data.pickupCity}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666;">إلى:</td>
                  <td style="padding: 8px 0; color: #333;">${data.destinationCity}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666;">طريقة الشحن:</td>
                  <td style="padding: 8px 0; color: #333;">${data.shippingMethod}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666;">الحالة:</td>
                  <td style="padding: 8px 0; color: #ff9800; font-weight: bold;">قيد الانتظار</td>
                </tr>
              </table>
            </div>
            
            <p style="color: #333; line-height: 1.8;">سيتم التواصل معك قريباً لتأكيد موعد الاستلام.</p>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #666; font-size: 14px;">للاستفسارات، تواصل معنا:</p>
              <p style="color: #1a5f2a; font-weight: bold;">contact.sars@gmail.com</p>
            </div>
          </div>
          
          <div style="background: #333; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
            <p style="color: #999; margin: 0; font-size: 12px;">© 2024 SARS - جميع الحقوق محفوظة</p>
          </div>
        </div>
      ` : `
        <div style="font-family: 'Segoe UI', Tahoma, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #1a5f2a 0%, #2d8a3e 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">SARS</h1>
            <p style="color: #e8f5e9; margin: 10px 0 0 0;">Fast & Secure Shipping Inside Syria</p>
          </div>
          
          <div style="background: #ffffff; padding: 30px; border: 1px solid #e0e0e0; border-top: none;">
            <h2 style="color: #1a5f2a; margin-top: 0;">Hello ${data.customerName}!</h2>
            <p style="color: #333; line-height: 1.8;">Thank you for choosing SARS. Your shipping request has been received successfully.</p>
            
            <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #1a5f2a; margin-top: 0;">Order Details:</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #666;">Tracking Number:</td>
                  <td style="padding: 8px 0; color: #1a5f2a; font-weight: bold;">${data.trackingNumber}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666;">From:</td>
                  <td style="padding: 8px 0; color: #333;">${data.pickupCity}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666;">To:</td>
                  <td style="padding: 8px 0; color: #333;">${data.destinationCity}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666;">Shipping Method:</td>
                  <td style="padding: 8px 0; color: #333;">${data.shippingMethod}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666;">Status:</td>
                  <td style="padding: 8px 0; color: #ff9800; font-weight: bold;">Pending</td>
                </tr>
              </table>
            </div>
            
            <p style="color: #333; line-height: 1.8;">We will contact you soon to confirm the pickup schedule.</p>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #666; font-size: 14px;">For inquiries, contact us:</p>
              <p style="color: #1a5f2a; font-weight: bold;">contact.sars@gmail.com</p>
            </div>
          </div>
          
          <div style="background: #333; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
            <p style="color: #999; margin: 0; font-size: 12px;">© 2024 SARS - All Rights Reserved</p>
          </div>
        </div>
      `,
    };
  },

  // Admin notification email
  adminNotification: (data) => ({
    subject: `طلب شحن جديد - ${data.trackingNumber} | New Shipping Request`,
    html: `
      <div style="font-family: 'Segoe UI', Tahoma, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #d32f2f 0%, #f44336 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">🚚 طلب شحن جديد</h1>
          <p style="color: #ffcdd2; margin: 10px 0 0 0;">New Shipping Request</p>
        </div>
        
        <div style="background: #ffffff; padding: 30px; border: 1px solid #e0e0e0; border-top: none;">
          <div style="background: #fff3e0; padding: 15px; border-radius: 8px; margin-bottom: 20px; border-right: 4px solid #ff9800;">
            <p style="margin: 0; color: #e65100; font-weight: bold;">⚡ يتطلب إجراء | Action Required</p>
          </div>
          
          <h3 style="color: #333; border-bottom: 2px solid #1a5f2a; padding-bottom: 10px;">معلومات العميل | Customer Info</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px 0; color: #666; width: 40%;">الاسم | Name:</td>
              <td style="padding: 8px 0; color: #333; font-weight: bold;">${data.customerName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">البريد | Email:</td>
              <td style="padding: 8px 0; color: #333;">${data.customerEmail}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">الهاتف | Phone:</td>
              <td style="padding: 8px 0; color: #333;">${data.customerPhone}</td>
            </tr>
          </table>
          
          <h3 style="color: #333; border-bottom: 2px solid #1a5f2a; padding-bottom: 10px;">تفاصيل الشحن | Shipping Details</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px 0; color: #666; width: 40%;">رقم التتبع | Tracking:</td>
              <td style="padding: 8px 0; color: #1a5f2a; font-weight: bold; font-size: 16px;">${data.trackingNumber}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">من | From:</td>
              <td style="padding: 8px 0; color: #333;">${data.pickupCity}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">إلى | To:</td>
              <td style="padding: 8px 0; color: #333;">${data.destinationCity}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">طريقة الشحن | Method:</td>
              <td style="padding: 8px 0; color: #333;">${data.shippingMethod}</td>
            </tr>
          </table>
          
          ${data.description ? `
          <h3 style="color: #333; border-bottom: 2px solid #1a5f2a; padding-bottom: 10px;">الوصف | Description</h3>
          <p style="color: #333; background: #f5f5f5; padding: 15px; border-radius: 8px;">${data.description}</p>
          ` : ''}
          
          <div style="text-align: center; margin-top: 30px;">
            <p style="color: #666; font-size: 14px;">تم الإرسال في | Sent at: ${new Date().toLocaleString('ar-SY')}</p>
          </div>
        </div>
        
        <div style="background: #333; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="color: #999; margin: 0; font-size: 12px;">SARS Admin Panel</p>
        </div>
      </div>
    `,
  }),

  // Employee assignment notification
  employeeAssignment: (data) => ({
    subject: `تم تعيين طلب شحن جديد لك - ${data.trackingNumber}`,
    html: `
      <div style="font-family: 'Segoe UI', Tahoma, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #1565c0 0%, #1976d2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">📦 طلب شحن جديد</h1>
          <p style="color: #bbdefb; margin: 10px 0 0 0;">New Assignment</p>
        </div>
        
        <div style="background: #ffffff; padding: 30px; border: 1px solid #e0e0e0; border-top: none;">
          <h2 style="color: #1565c0; margin-top: 0;">مرحباً ${data.employeeName}!</h2>
          <p style="color: #333; line-height: 1.8;">تم تعيين طلب شحن جديد لك. يرجى مراجعة التفاصيل أدناه:</p>
          
          <div style="background: #e3f2fd; padding: 20px; border-radius: 8px; margin: 20px 0; border-right: 4px solid #1565c0;">
            <h3 style="color: #1565c0; margin-top: 0;">تفاصيل الطلب:</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #666;">رقم التتبع:</td>
                <td style="padding: 8px 0; color: #1565c0; font-weight: bold;">${data.trackingNumber}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666;">اسم العميل:</td>
                <td style="padding: 8px 0; color: #333;">${data.customerName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666;">هاتف العميل:</td>
                <td style="padding: 8px 0; color: #333;">${data.customerPhone}</td>
              </tr>
            </table>
          </div>
          
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">📍 معلومات الاستلام والتسليم:</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #666;">مدينة الاستلام:</td>
                <td style="padding: 8px 0; color: #333; font-weight: bold;">${data.pickupCity}</td>
              </tr>
              ${data.pickupAddress ? `
              <tr>
                <td style="padding: 8px 0; color: #666;">عنوان الاستلام:</td>
                <td style="padding: 8px 0; color: #333;">${data.pickupAddress}</td>
              </tr>
              ` : ''}
              <tr>
                <td style="padding: 8px 0; color: #666;">مدينة التسليم:</td>
                <td style="padding: 8px 0; color: #333; font-weight: bold;">${data.destinationCity}</td>
              </tr>
              ${data.destinationAddress ? `
              <tr>
                <td style="padding: 8px 0; color: #666;">عنوان التسليم:</td>
                <td style="padding: 8px 0; color: #333;">${data.destinationAddress}</td>
              </tr>
              ` : ''}
            </table>
          </div>
          
          ${data.description ? `
          <div style="background: #fff8e1; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #666;"><strong>وصف الشحنة:</strong></p>
            <p style="margin: 10px 0 0 0; color: #333;">${data.description}</p>
          </div>
          ` : ''}
          
          <p style="color: #333; line-height: 1.8;">يرجى التواصل مع العميل لتحديد موعد الاستلام.</p>
        </div>
        
        <div style="background: #333; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="color: #999; margin: 0; font-size: 12px;">© 2024 SARS - نظام إدارة الشحن</p>
        </div>
      </div>
    `,
  }),

  // Contact form email
  contactForm: (data) => ({
    subject: `رسالة جديدة من نموذج الاتصال - ${data.name}`,
    html: `
      <div style="font-family: 'Segoe UI', Tahoma, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #7b1fa2 0%, #9c27b0 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">✉️ رسالة جديدة</h1>
          <p style="color: #e1bee7; margin: 10px 0 0 0;">New Contact Message</p>
        </div>
        
        <div style="background: #ffffff; padding: 30px; border: 1px solid #e0e0e0; border-top: none;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 0; color: #666; border-bottom: 1px solid #eee;">الاسم | Name:</td>
              <td style="padding: 12px 0; color: #333; border-bottom: 1px solid #eee; font-weight: bold;">${data.name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; color: #666; border-bottom: 1px solid #eee;">البريد | Email:</td>
              <td style="padding: 12px 0; color: #333; border-bottom: 1px solid #eee;">${data.email}</td>
            </tr>
            ${data.phone ? `
            <tr>
              <td style="padding: 12px 0; color: #666; border-bottom: 1px solid #eee;">الهاتف | Phone:</td>
              <td style="padding: 12px 0; color: #333; border-bottom: 1px solid #eee;">${data.phone}</td>
            </tr>
            ` : ''}
            <tr>
              <td style="padding: 12px 0; color: #666;">الموضوع | Subject:</td>
              <td style="padding: 12px 0; color: #333;">${data.subject || 'غير محدد'}</td>
            </tr>
          </table>
          
          <div style="margin-top: 20px; padding: 20px; background: #f5f5f5; border-radius: 8px;">
            <h3 style="color: #333; margin-top: 0;">الرسالة | Message:</h3>
            <p style="color: #333; line-height: 1.8; white-space: pre-wrap;">${data.message}</p>
          </div>
          
          <div style="text-align: center; margin-top: 30px;">
            <p style="color: #666; font-size: 14px;">تم الإرسال في | Sent at: ${new Date().toLocaleString('ar-SY')}</p>
          </div>
        </div>
        
        <div style="background: #333; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="color: #999; margin: 0; font-size: 12px;">SARS Contact System</p>
        </div>
      </div>
    `,
  }),
};

// Email service class
class EmailService {
  constructor() {
    this.transporter = createTransporter();
  }

  async sendEmail(to, template, data) {
    try {
      const emailContent = templates[template](data);
      
      const mailOptions = {
        from: process.env.EMAIL_FROM || 'SARS Shipping <contact.sars@gmail.com>',
        to,
        subject: emailContent.subject,
        html: emailContent.html,
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('Email sent:', info.messageId);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error('Email error:', error);
      return { success: false, error: error.message };
    }
  }

  // Send customer confirmation
  async sendCustomerConfirmation(customerEmail, data, lang = 'ar') {
    return this.sendEmail(customerEmail, 'customerConfirmation', { ...data, lang });
  }

  // Send admin notification
  async sendAdminNotification(data) {
    const adminEmail = process.env.ADMIN_EMAIL || 'contact.sars@gmail.com';
    return this.sendEmail(adminEmail, 'adminNotification', data);
  }

  // Send employee assignment
  async sendEmployeeAssignment(employeeEmail, data) {
    return this.sendEmail(employeeEmail, 'employeeAssignment', data);
  }

  // Send contact form message
  async sendContactForm(data) {
    const adminEmail = process.env.ADMIN_EMAIL || 'contact.sars@gmail.com';
    return this.sendEmail(adminEmail, 'contactForm', data);
  }
}

module.exports = new EmailService();