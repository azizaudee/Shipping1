import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Truck, 
  Shield, 
  MapPin, 
  Headphones, 
  ArrowLeft, 
  ArrowRight,
  Package,
  Clock,
  CheckCircle
} from 'lucide-react';
import { useLanguageStore } from '../store/useStore';

const Home = () => {
  const { t } = useTranslation();
  const { direction } = useLanguageStore();
  const Arrow = direction === 'rtl' ? ArrowLeft : ArrowRight;

  const features = [
    {
      icon: Truck,
      title: t('home.features.fast.title'),
      description: t('home.features.fast.description'),
      color: 'bg-blue-500',
    },
    {
      icon: Shield,
      title: t('home.features.secure.title'),
      description: t('home.features.secure.description'),
      color: 'bg-green-500',
    },
    {
      icon: MapPin,
      title: t('home.features.coverage.title'),
      description: t('home.features.coverage.description'),
      color: 'bg-purple-500',
    },
    {
      icon: Headphones,
      title: t('home.features.support.title'),
      description: t('home.features.support.description'),
      color: 'bg-orange-500',
    },
  ];

  const stats = [
    { value: '25+', label: t('home.stats.cities') },
    { value: '10K+', label: t('home.stats.deliveries') },
    { value: '5K+', label: t('home.stats.customers') },
    { value: '98%', label: t('home.stats.satisfaction') },
  ];

  const steps = [
    {
      icon: Package,
      title: direction === 'rtl' ? 'أرسل طلبك' : 'Submit Request',
      description: direction === 'rtl' 
        ? 'املأ نموذج طلب الشحن بالتفاصيل المطلوبة' 
        : 'Fill out the shipping request form with required details',
    },
    {
      icon: Clock,
      title: direction === 'rtl' ? 'نستلم شحنتك' : 'We Pick Up',
      description: direction === 'rtl' 
        ? 'سيقوم فريقنا باستلام الشحنة من موقعك' 
        : 'Our team will pick up the shipment from your location',
    },
    {
      icon: Truck,
      title: direction === 'rtl' ? 'نوصل بأمان' : 'Safe Delivery',
      description: direction === 'rtl' 
        ? 'نوصل شحنتك بأمان إلى الوجهة المطلوبة' 
        : 'We deliver your shipment safely to the destination',
    },
    {
      icon: CheckCircle,
      title: direction === 'rtl' ? 'تم التسليم' : 'Delivered',
      description: direction === 'rtl' 
        ? 'يتم تأكيد التسليم وإشعارك فوراً' 
        : 'Delivery is confirmed and you are notified immediately',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20 md:py-32 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-48 h-48 border-4 border-white rounded-full" />
          <div className="absolute top-1/2 left-1/4 w-24 h-24 border-4 border-white rounded-full" />
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 animate-fade-in">
              {t('home.hero.title')}
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl mb-6 text-primary-100 animate-fade-in">
              {t('home.hero.subtitle')}
            </p>
            <p className="text-lg md:text-xl text-primary-200 mb-8 max-w-2xl mx-auto animate-fade-in">
              {t('home.hero.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Link
                to="/request-shipping"
                className="btn btn-lg bg-white text-primary-500 hover:bg-gray-100 shadow-xl"
              >
                {t('home.hero.cta')}
                <Arrow className="w-5 h-5" />
              </Link>
              <Link
                to="/track"
                className="btn btn-lg btn-outline-white"
              >
                {t('home.hero.trackCta')}
              </Link>
            </div>
          </div>
        </div>

        {/* Wave Decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="#f9fafb"
            />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('home.features.title')}
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card card-hover text-center group"
              >
                <div
                  className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {direction === 'rtl' ? 'كيف يعمل؟' : 'How It Works?'}
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="card text-center">
                  <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {index + 1}
                  </div>
                  <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-7 h-7 text-primary-500" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/4 -left-4 rtl:left-auto rtl:-right-4 w-8 h-0.5 bg-primary-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section gradient-hero text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('home.cta.title')}
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              {t('home.cta.description')}
            </p>
            <Link
              to="/request-shipping"
              className="btn btn-lg bg-white text-primary-500 hover:bg-gray-100 shadow-xl"
            >
              {t('home.cta.button')}
              <Arrow className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;