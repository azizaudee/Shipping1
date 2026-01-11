# SARS - Syrian Shipping Management System
# نظام سارس لإدارة الشحن السوري

![SARS Logo](frontend/public/logo.svg)

A comprehensive full-stack shipping management system for SARS - a Syrian shipping company operating exclusively within Syria.

نظام شامل لإدارة الشحن لشركة سارس - شركة شحن سورية تعمل حصرياً داخل سوريا.

## 🚀 Features | المميزات

### Customer Features | مميزات العملاء
- **Bilingual Support** - Full Arabic and English support with RTL/LTR switching
- **Shipping Request** - Easy-to-use form for requesting shipping services
- **Order Tracking** - Track shipments using tracking number
- **Multiple Payment Options** - PayPal and Cash on Delivery
- **Responsive Design** - Works on all devices

### Admin Features | مميزات الإدارة
- **Dashboard** - Overview of all shipping statistics
- **Request Management** - View, update, and assign shipping requests
- **User Management** - Manage admin and employee accounts
- **Cities Management** - Add, edit, and manage Syrian cities
- **Shipping Methods** - Configure shipping methods and pricing
- **Email Notifications** - Automatic emails for customers and employees

## 🛠️ Tech Stack | التقنيات المستخدمة

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Zustand** for state management
- **i18next** for internationalization
- **Axios** for API calls
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **Sequelize ORM** with PostgreSQL/MySQL
- **JWT** for authentication
- **Nodemailer** for emails
- **Express Validator** for input validation
- **Helmet** for security headers
- **CORS** for cross-origin requests

## 📁 Project Structure | هيكل المشروع

```
sars-shipping/
├── frontend/                 # React frontend application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── layouts/         # Page layouts
│   │   ├── pages/           # Page components
│   │   │   ├── admin/       # Admin panel pages
│   │   │   └── ...          # Public pages
│   │   ├── services/        # API services
│   │   ├── store/           # Zustand stores
│   │   ├── i18n/            # Translation files
│   │   └── ...
│   └── ...
├── backend/                  # Node.js backend application
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── models/          # Sequelize models
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Custom middleware
│   │   ├── services/        # Business logic services
│   │   ├── seeders/         # Database seeders
│   │   └── server.js        # Express server
│   └── ...
└── README.md
```

## 🚀 Getting Started | البدء

### Prerequisites | المتطلبات

- Node.js 18+ 
- PostgreSQL or MySQL database
- npm or yarn

### Backend Setup | إعداد الخادم

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure your `.env` file:
```env
# Server
PORT=5000
NODE_ENV=development

# Database (PostgreSQL)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sars_shipping
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_DIALECT=postgres

# JWT
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

# Email (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=contact.sars@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=SARS Shipping <contact.sars@gmail.com>
ADMIN_EMAIL=contact.sars@gmail.com

# Frontend URL
FRONTEND_URL=http://localhost:5173

# PayPal
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_CLIENT_SECRET=your_paypal_client_secret
PAYPAL_MODE=sandbox
```

5. Create the database:
```sql
CREATE DATABASE sars_shipping;
```

6. Run database migrations and seed:
```bash
npm run seed
```

7. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

### Frontend Setup | إعداد الواجهة

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure your `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_PAYPAL_CLIENT_ID=your_paypal_client_id
VITE_APP_NAME=SARS
VITE_DEFAULT_LANGUAGE=ar
```

5. Start the development server:
```bash
npm run dev
```

6. Build for production:
```bash
npm run build
```

## 📧 Email Configuration | إعداد البريد الإلكتروني

### Gmail Setup
1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account → Security → App passwords
   - Select "Mail" and your device
   - Copy the generated password
3. Use this password in `EMAIL_PASSWORD`

### Email Templates
The system sends three types of emails:
- **Customer Confirmation** - Sent when a shipping request is submitted
- **Admin Notification** - Sent to admin when new request arrives
- **Employee Assignment** - Sent when a request is assigned to an employee

## 🔐 Default Admin Account | حساب المدير الافتراضي

After running the seed command, you can login with:
- **Email:** admin@sars.sy
- **Password:** admin123456

⚠️ **Important:** Change this password immediately in production!

## 🌐 API Endpoints | نقاط النهاية

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Shipping Requests
- `POST /api/shipping-requests` - Create new request
- `GET /api/shipping-requests` - Get all requests (admin)
- `GET /api/shipping-requests/:id` - Get single request
- `GET /api/shipping-requests/track/:trackingNumber` - Track by number
- `PUT /api/shipping-requests/:id/status` - Update status
- `PUT /api/shipping-requests/:id/assign` - Assign employee
- `GET /api/shipping-requests/stats` - Get statistics

### Cities
- `GET /api/cities` - Get all cities
- `POST /api/cities` - Create city (admin)
- `PUT /api/cities/:id` - Update city (admin)
- `DELETE /api/cities/:id` - Delete city (admin)

### Shipping Methods
- `GET /api/shipping-methods` - Get all methods
- `POST /api/shipping-methods` - Create method (admin)
- `PUT /api/shipping-methods/:id` - Update method (admin)
- `DELETE /api/shipping-methods/:id` - Delete method (admin)

### Users
- `GET /api/users` - Get all users (admin)
- `POST /api/users` - Create user (admin)
- `PUT /api/users/:id` - Update user (admin)
- `DELETE /api/users/:id` - Delete user (admin)

### Contact
- `POST /api/contact` - Send contact message

### Payments
- `POST /api/payments/create-order` - Create PayPal order
- `POST /api/payments/capture-order` - Capture PayPal payment

## 🚢 Deployment | النشر

### Frontend (Vercel/Netlify)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `dist` folder to Vercel or Netlify

3. Set environment variables in the hosting platform

### Backend (Railway/Render/VPS)

1. Set up PostgreSQL database
2. Configure environment variables
3. Deploy the backend folder
4. Run migrations: `npm run seed`

### Docker (Optional)

```dockerfile
# Backend Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🔒 Security Features | ميزات الأمان

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - bcrypt with salt rounds
- **Input Validation** - Express validator on all inputs
- **Rate Limiting** - Prevent brute force attacks
- **CORS Configuration** - Controlled cross-origin access
- **Helmet** - Security headers
- **SQL Injection Prevention** - Sequelize ORM parameterized queries

## 📱 Syrian Cities Included | المدن السورية المضمنة

The system comes pre-seeded with major Syrian cities:
- Damascus (دمشق)
- Aleppo (حلب)
- Homs (حمص)
- Latakia (اللاذقية)
- Hama (حماة)
- Tartus (طرطوس)
- Deir ez-Zor (دير الزور)
- Raqqa (الرقة)
- Idlib (إدلب)
- Daraa (درعا)
- Al-Hasakah (الحسكة)
- Al-Suwayda (السويداء)
- Quneitra (القنيطرة)
- Rural Damascus (ريف دمشق)

## 🚚 Shipping Methods | طرق الشحن

Pre-configured shipping methods:
- **SARS Standard** - Standard delivery (3-5 days)
- **SARS Express** - Fast delivery (1-2 days)
- **Documents** - Document shipping (2-3 days)
- **DHL Style** - Premium service (1-2 days)
- **UPS Style** - Reliable service (2-4 days)
- **iMail/Postal** - Economy option (5-7 days)

## 🤝 Contributing | المساهمة

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License | الرخصة

This project is licensed under the MIT License.

## 📞 Contact | التواصل

- **Email:** contact.sars@gmail.com
- **Website:** [SARS Shipping](https://sars-shipping.com)

---

Made with ❤️ for Syria | صنع بحب لسوريا