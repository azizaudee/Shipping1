import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Search, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguageStore, useShippingStore } from '../store/useStore';
import { citiesAPI } from '../services/api';
import toast from 'react-hot-toast';

const Cities = () => {
  const { t } = useTranslation();
  const { language, direction } = useLanguageStore();
  const { cities, setCities } = useShippingStore();
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const Arrow = direction === 'rtl' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    fetchCities();
  }, []);

  const fetchCities = async () => {
    try {
      setLoading(true);
      const response = await citiesAPI.getAll({ active: 'true' });
      setCities(response.data.data.cities);
    } catch (error) {
      console.error('Error fetching cities:', error);
      toast.error(t('errors.serverError'));
    } finally {
      setLoading(false);
    }
  };

  const filteredCities = cities.filter((city) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      city.nameAr.toLowerCase().includes(searchLower) ||
      city.nameEn.toLowerCase().includes(searchLower) ||
      (city.governorate && city.governorate.toLowerCase().includes(searchLower))
    );
  });

  // Group cities by governorate
  const groupedCities = filteredCities.reduce((acc, city) => {
    const gov = city.governorate || (direction === 'rtl' ? 'أخرى' : 'Other');
    if (!acc[gov]) {
      acc[gov] = [];
    }
    acc[gov].push(city);
    return acc;
  }, {});

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20 md:py-28">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('cities.title')}
            </h1>
            <p className="text-xl text-primary-100">
              {t('cities.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8 bg-white border-b">
        <div className="container-custom">
          <div className="max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute top-1/2 start-4 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={t('cities.searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input ps-12"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cities List */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="spinner" />
            </div>
          ) : filteredCities.length === 0 ? (
            <div className="text-center py-20">
              <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                {searchTerm 
                  ? (direction === 'rtl' ? 'لم يتم العثور على مدن مطابقة' : 'No matching cities found')
                  : (direction === 'rtl' ? 'لا توجد مدن متاحة' : 'No cities available')}
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {Object.entries(groupedCities).map(([governorate, govCities]) => (
                <div key={governorate}>
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary-500" />
                    {governorate}
                    <span className="text-sm font-normal text-gray-500">
                      ({govCities.length})
                    </span>
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {govCities.map((city) => (
                      <Link
                        key={city.id}
                        to={`/request-shipping?pickup=${city.id}`}
                        className="card card-hover text-center group"
                      >
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-primary-500 transition-colors">
                          <MapPin className="w-5 h-5 text-primary-500 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="font-semibold text-gray-900">
                          {language === 'ar' ? city.nameAr : city.nameEn}
                        </h3>
                        {language !== 'ar' && (
                          <p className="text-sm text-gray-500">{city.nameAr}</p>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {direction === 'rtl' ? 'تغطيتنا في سوريا' : 'Our Coverage in Syria'}
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full" />
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-100 rounded-2xl p-8 text-center">
              <div className="w-full h-64 md:h-96 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-primary-500 mx-auto mb-4" />
                  <p className="text-primary-600 font-semibold text-lg">
                    {direction === 'rtl' 
                      ? `نغطي ${cities.length}+ مدينة في جميع أنحاء سوريا` 
                      : `Covering ${cities.length}+ cities across Syria`}
                  </p>
                </div>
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
              {direction === 'rtl' ? 'أرسل شحنتك الآن' : 'Send Your Shipment Now'}
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              {direction === 'rtl' 
                ? 'من أي مدينة إلى أي مدينة داخل سوريا' 
                : 'From any city to any city within Syria'}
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

export default Cities;