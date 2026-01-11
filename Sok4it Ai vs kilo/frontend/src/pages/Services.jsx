import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Package, Zap, FileText, Box, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { useLanguageStore } from '../store/useStore';

const Services = () => {
  const { t } = useTranslation();
  const { direction } = useLanguageStore();
  const Arrow = direction === 'rtl' ? ArrowLeft : ArrowRight;

  const services = [
    {
      icon: Package,
      title: t('services.standard.title'),
      description: t('services.standard.description'),
      color: 'bg-blue-500',
      features: direction === 'rtl' 
        ? ['توصيل خلال 3-5 أيام عمل', 'تتبع الشحنة', 'تأمين أساسي', 'أسعار اقتصادية']
        : ['Delivery within 3-5 business days', 'Shipment tracking', 'Basic insurance', 'Economical prices'],
    },
    {
      icon: Zap,
      title: t('services.express.title'),
      description: t('services.express.description'),
      color: 'bg-orange-500',
      features: direction === 'rtl' 
        ? ['توصيل في نفس اليوم أو اليوم التالي', 'أولوية في المعالجة', 'تتبع مباشر', 'تأمين شامل']
        : ['Same-day or next-day delivery', 'Priority processing', 'Live tracking', 'Comprehensive insurance'],
    },
    {
      icon: FileText,
      title: t('services.documents.title'),
      description: t('services.documents.description'),
      color: 'bg-green-500',
      features: direction === 'rtl' 
        ? ['شحن آمن للوثائق', 'تغليف خاص', 'سرية تامة', 'توقيع عند الاستلام']
        : ['Secure document shipping', 'Special packaging', 'Complete confidentiality', 'Signature on delivery'],
    },
    {
      icon: Box,
      title: t('services.packages.title'),
      description: t('services.packages.description'),
      color: 'bg-purple-500',
      features: direction === 'rtl' 
        ? ['جميع الأحجام والأوزان', 'تغليف احترافي', 'معالجة خاصة للأغراض الهشة', 'تأمين حسب القيمة']
        : ['All sizes and weights', 'Professional packaging', 'Special handling for fragile items', 'Value-based insurance'],
    },
  ];

  const additionalServices = [
    {
      title: direction === 'rtl' ? 'التغليف الاحترافي' : 'Professional Packaging',
      description: direction === 'rtl' 
        ? 'نوفر خدمة تغليف احترافية لحماية شحناتك' 
        : 'We provide professional packaging service to protect your shipments',
    },
    {
      title: direction === 'rtl' ? 'التأمين على الشحنات' : 'Shipment Insurance',
      description: direction === 'rtl' 
        ? 'تأمين شامل على جميع الشحنات ضد الفقدان والتلف' 
        : 'Comprehensive insurance on all shipments against loss and damage',
    },
    {
      title: direction === 'rtl' ? 'الدفع عند الاستلام' : 'Cash on Delivery',
      description: direction === 'rtl' 
        ? 'إمكانية الدفع نقداً عند استلام الشحنة' 
        : 'Option to pay cash upon receiving the shipment',
    },
    {
      title: direction === 'rtl' ? 'الاستلام من الموقع' : 'Pickup from Location',
      description: direction === 'rtl' 
        ? 'نستلم شحنتك من موقعك مباشرة' 
        : 'We pick up your shipment directly from your location',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20 md:py-28">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('services.title')}
            </h1>
            <p className="text-xl text-primary-100">
              {t('services.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="card border-2 border-gray-100 hover:border-primary-200 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center flex-shrink-0`}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {direction === 'rtl' ? 'خدمات إضافية' : 'Additional Services'}
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <div key={index} className="card card-hover text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-primary-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Note */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {direction === 'rtl' ? 'أسعار تنافسية' : 'Competitive Prices'}
            </h2>
            <p className="text-gray-600 mb-8">
              {direction === 'rtl' 
                ? 'نقدم أسعاراً تنافسية تناسب جميع الميزانيات. تختلف الأسعار حسب المسافة والوزن وطريقة الشحن المختارة.' 
                : 'We offer competitive prices that suit all budgets. Prices vary based on distance, weight, and selected shipping method.'}
            </p>
            <Link
              to="/shipping-methods"
              className="btn btn-primary"
            >
              {direction === 'rtl' ? 'عرض طرق الشحن والأسعار' : 'View Shipping Methods & Prices'}
              <Arrow className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section gradient-hero text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {direction === 'rtl' ? 'جاهز للبدء؟' : 'Ready to Start?'}
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              {direction === 'rtl' 
                ? 'اطلب شحنتك الآن واستمتع بخدمة شحن موثوقة وسريعة' 
                : 'Request your shipment now and enjoy reliable and fast shipping service'}
            </p>
            <Link
              to="/request-shipping"
              className="btn btn-lg bg-white text-primary-500 hover:bg-gray-100 shadow-xl"
            >
              {t('nav.requestShipping')}
              <Arrow className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;