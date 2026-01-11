import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Truck, Zap, Package, Box, Mail, Clock, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguageStore, useShippingStore } from '../store/useStore';
import { shippingMethodsAPI } from '../services/api';
import toast from 'react-hot-toast';

const ShippingMethods = () => {
  const { t } = useTranslation();
  const { language, direction } = useLanguageStore();
  const { shippingMethods, setShippingMethods } = useShippingStore();
  const [loading, setLoading] = useState(true);
  const Arrow = direction === 'rtl' ? ArrowLeft : ArrowRight;

  const iconMap = {
    truck: Truck,
    zap: Zap,
    package: Package,
    box: Box,
    mail: Mail,
  };

  useEffect(() => {
    fetchShippingMethods();
  }, []);

  const fetchShippingMethods = async () => {
    try {
      setLoading(true);
      const response = await shippingMethodsAPI.getAll({ active: 'true' });
      setShippingMethods(response.data.data.methods);
    } catch (error) {
      console.error('Error fetching shipping methods:', error);
      toast.error(t('errors.serverError'));
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat(language === 'ar' ? 'ar-SY' : 'en-US').format(price);
  };

  const getIcon = (iconName) => {
    return iconMap[iconName] || Package;
  };

  const colorClasses = [
    'bg-blue-500',
    'bg-orange-500',
    'bg-green-500',
    'bg-purple-500',
    'bg-red-500',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20 md:py-28">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('shippingMethods.title')}
            </h1>
            <p className="text-xl text-primary-100">
              {t('shippingMethods.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Shipping Methods List */}
      <section className="section bg-white">
        <div className="container-custom">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="spinner" />
            </div>
          ) : shippingMethods.length === 0 ? (
            <div className="text-center py-20">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                {direction === 'rtl' ? 'لا توجد طرق شحن متاحة حالياً' : 'No shipping methods available'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {shippingMethods.map((method, index) => {
                const IconComponent = getIcon(method.icon);
                const colorClass = colorClasses[index % colorClasses.length];
                
                return (
                  <div
                    key={method.id}
                    className="card border-2 border-gray-100 hover:border-primary-200 transition-all hover:shadow-xl"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className={`w-14 h-14 ${colorClass} rounded-xl flex items-center justify-center flex-shrink-0`}
                      >
                        <IconComponent className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          {language === 'ar' ? method.nameAr : method.nameEn}
                        </h3>
                        {method.estimatedDays && (
                          <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                            <Clock className="w-4 h-4" />
                            {method.estimatedDays}
                          </div>
                        )}
                      </div>
                    </div>

                    {(method.descriptionAr || method.descriptionEn) && (
                      <p className="text-gray-600 mb-4">
                        {language === 'ar' ? method.descriptionAr : method.descriptionEn}
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <span className="text-sm text-gray-500">{t('shippingMethods.price')}</span>
                        <div className="text-2xl font-bold text-primary-500">
                          {formatPrice(method.price)}
                          <span className="text-sm font-normal text-gray-500 ms-1">
                            {direction === 'rtl' ? 'ل.س' : 'SYP'}
                          </span>
                        </div>
                      </div>
                      <Link
                        to={`/request-shipping?method=${method.id}`}
                        className="btn btn-primary btn-sm"
                      >
                        {t('shippingMethods.selectMethod')}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {direction === 'rtl' ? 'ملاحظات هامة' : 'Important Notes'}
                </h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                    {direction === 'rtl' 
                      ? 'الأسعار المعروضة هي أسعار أساسية وقد تختلف حسب الوزن والحجم' 
                      : 'Displayed prices are base prices and may vary based on weight and size'}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                    {direction === 'rtl' 
                      ? 'أوقات التوصيل المقدرة قد تتأثر بالظروف الجوية والأمنية' 
                      : 'Estimated delivery times may be affected by weather and security conditions'}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                    {direction === 'rtl' 
                      ? 'جميع الشحنات مؤمنة ضد الفقدان والتلف' 
                      : 'All shipments are insured against loss and damage'}
                  </li>
                </ul>
              </div>

              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {direction === 'rtl' ? 'طرق الدفع المتاحة' : 'Available Payment Methods'}
                </h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                    {direction === 'rtl' ? 'الدفع نقداً عند الاستلام' : 'Cash on Delivery'}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    {direction === 'rtl' ? 'الدفع عبر PayPal' : 'PayPal Payment'}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                    {direction === 'rtl' ? 'الدفع المسبق في الفرع' : 'Prepayment at Branch'}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section gradient-hero text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {direction === 'rtl' ? 'اختر طريقة الشحن المناسبة' : 'Choose the Right Shipping Method'}
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              {direction === 'rtl' 
                ? 'ابدأ الآن وأرسل شحنتك بأمان وسرعة' 
                : 'Start now and send your shipment safely and quickly'}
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

export default ShippingMethods;