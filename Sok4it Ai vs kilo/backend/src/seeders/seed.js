require('dotenv').config();
const { sequelize, User, City, ShippingMethod } = require('../models');
const bcrypt = require('bcryptjs');

// Syrian cities data
const syrianCities = [
  { nameAr: 'دمشق', nameEn: 'Damascus', governorate: 'دمشق', sortOrder: 1 },
  { nameAr: 'حلب', nameEn: 'Aleppo', governorate: 'حلب', sortOrder: 2 },
  { nameAr: 'حمص', nameEn: 'Homs', governorate: 'حمص', sortOrder: 3 },
  { nameAr: 'حماة', nameEn: 'Hama', governorate: 'حماة', sortOrder: 4 },
  { nameAr: 'اللاذقية', nameEn: 'Latakia', governorate: 'اللاذقية', sortOrder: 5 },
  { nameAr: 'طرطوس', nameEn: 'Tartus', governorate: 'طرطوس', sortOrder: 6 },
  { nameAr: 'دير الزور', nameEn: 'Deir ez-Zor', governorate: 'دير الزور', sortOrder: 7 },
  { nameAr: 'الرقة', nameEn: 'Raqqa', governorate: 'الرقة', sortOrder: 8 },
  { nameAr: 'الحسكة', nameEn: 'Al-Hasakah', governorate: 'الحسكة', sortOrder: 9 },
  { nameAr: 'إدلب', nameEn: 'Idlib', governorate: 'إدلب', sortOrder: 10 },
  { nameAr: 'درعا', nameEn: 'Daraa', governorate: 'درعا', sortOrder: 11 },
  { nameAr: 'السويداء', nameEn: 'As-Suwayda', governorate: 'السويداء', sortOrder: 12 },
  { nameAr: 'القنيطرة', nameEn: 'Quneitra', governorate: 'القنيطرة', sortOrder: 13 },
  { nameAr: 'ريف دمشق', nameEn: 'Rif Dimashq', governorate: 'ريف دمشق', sortOrder: 14 },
  // Additional cities
  { nameAr: 'جبلة', nameEn: 'Jableh', governorate: 'اللاذقية', sortOrder: 15 },
  { nameAr: 'بانياس', nameEn: 'Baniyas', governorate: 'طرطوس', sortOrder: 16 },
  { nameAr: 'صافيتا', nameEn: 'Safita', governorate: 'طرطوس', sortOrder: 17 },
  { nameAr: 'القامشلي', nameEn: 'Qamishli', governorate: 'الحسكة', sortOrder: 18 },
  { nameAr: 'منبج', nameEn: 'Manbij', governorate: 'حلب', sortOrder: 19 },
  { nameAr: 'الباب', nameEn: 'Al-Bab', governorate: 'حلب', sortOrder: 20 },
  { nameAr: 'عفرين', nameEn: 'Afrin', governorate: 'حلب', sortOrder: 21 },
  { nameAr: 'تدمر', nameEn: 'Palmyra', governorate: 'حمص', sortOrder: 22 },
  { nameAr: 'القصير', nameEn: 'Al-Qusayr', governorate: 'حمص', sortOrder: 23 },
  { nameAr: 'السلمية', nameEn: 'Salamiyah', governorate: 'حماة', sortOrder: 24 },
  { nameAr: 'مصياف', nameEn: 'Masyaf', governorate: 'حماة', sortOrder: 25 },
];

// Shipping methods data
const shippingMethods = [
  {
    nameAr: 'توصيل SARS المحلي',
    nameEn: 'SARS Local Delivery',
    descriptionAr: 'خدمة التوصيل المحلية الموثوقة من SARS داخل سوريا',
    descriptionEn: 'Reliable local delivery service by SARS within Syria',
    price: 5000,
    estimatedDays: '2-4 أيام عمل',
    icon: 'truck',
    sortOrder: 1,
  },
  {
    nameAr: 'التوصيل السريع',
    nameEn: 'Express Delivery',
    descriptionAr: 'توصيل سريع في نفس اليوم أو اليوم التالي للمدن الرئيسية',
    descriptionEn: 'Same-day or next-day delivery for major cities',
    price: 10000,
    estimatedDays: '1-2 أيام عمل',
    icon: 'zap',
    sortOrder: 2,
  },
  {
    nameAr: 'DHL',
    nameEn: 'DHL',
    descriptionAr: 'خدمة DHL للشحن السريع والموثوق',
    descriptionEn: 'DHL fast and reliable shipping service',
    price: 15000,
    estimatedDays: '1-3 أيام عمل',
    icon: 'package',
    sortOrder: 3,
  },
  {
    nameAr: 'UPS',
    nameEn: 'UPS',
    descriptionAr: 'خدمة UPS للشحن الآمن',
    descriptionEn: 'UPS secure shipping service',
    price: 15000,
    estimatedDays: '1-3 أيام عمل',
    icon: 'box',
    sortOrder: 4,
  },
  {
    nameAr: 'البريد / iMail',
    nameEn: 'iMail / Postal',
    descriptionAr: 'خدمة البريد التقليدية بأسعار اقتصادية',
    descriptionEn: 'Traditional postal service at economical prices',
    price: 3000,
    estimatedDays: '5-7 أيام عمل',
    icon: 'mail',
    sortOrder: 5,
  },
];

// Default admin user
const defaultAdmin = {
  name: 'مدير النظام',
  email: 'admin@sars.sy',
  password: 'admin123456',
  role: 'admin',
  phone: '+963999999999',
};

const seed = async () => {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Sync database
    await sequelize.sync({ force: true });
    console.log('✅ Database synchronized (tables recreated)\n');

    // Create admin user
    console.log('👤 Creating admin user...');
    const admin = await User.create(defaultAdmin);
    console.log(`   ✅ Admin created: ${admin.email}\n`);

    // Create sample employee
    console.log('👤 Creating sample employee...');
    const employee = await User.create({
      name: 'موظف التوصيل',
      email: 'employee@sars.sy',
      password: 'employee123456',
      role: 'employee',
      phone: '+963988888888',
    });
    console.log(`   ✅ Employee created: ${employee.email}\n`);

    // Create cities
    console.log('🏙️ Creating Syrian cities...');
    const cities = await City.bulkCreate(syrianCities);
    console.log(`   ✅ ${cities.length} cities created\n`);

    // Create shipping methods
    console.log('📦 Creating shipping methods...');
    const methods = await ShippingMethod.bulkCreate(shippingMethods);
    console.log(`   ✅ ${methods.length} shipping methods created\n`);

    console.log('═══════════════════════════════════════════════════════');
    console.log('');
    console.log('   🎉 Database seeding completed successfully!');
    console.log('');
    console.log('   📧 Admin Login Credentials:');
    console.log(`      Email: ${defaultAdmin.email}`);
    console.log(`      Password: ${defaultAdmin.password}`);
    console.log('');
    console.log('   📧 Employee Login Credentials:');
    console.log('      Email: employee@sars.sy');
    console.log('      Password: employee123456');
    console.log('');
    console.log('═══════════════════════════════════════════════════════');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

// Run seeder
seed();