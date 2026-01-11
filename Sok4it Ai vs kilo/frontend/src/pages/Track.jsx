import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, Package, MapPin, Truck, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { useLanguageStore } from '../store/useStore';
import { shippingAPI } from '../services/api';
import toast from 'react-hot-toast';

const Track = () => {
  const { t } = useTranslation();
  const { trackingNumber: urlTrackingNumber } = useParams();
  const navigate = useNavigate();
  const { language, direction } = useLanguageStore();
  
  const [trackingNumber, setTrackingNumber] = useState(urlTrackingNumber || '');
  const [loading, setLoading] = useState(false);
  const [shipment, setShipment] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (urlTrackingNumber) {
      handleTrack(urlTrackingNumber);
    }
  }, [urlTrackingNumber]);

  const handleTrack = async (number = trackingNumber) => {
    if (!number.trim()) {
      toast.error(direction === 'rtl' ? 'يرجى إدخال رقم التتبع' : 'Please enter tracking number');
      return;
    }

    try {
      setLoading(true);
      setNotFound(false);
      setShipment(null);
      
      const response = await shippingAPI.track(number.trim());
      setShipment(response.data.data.request);
      
      // Update URL
      if (number !== urlTrackingNumber) {
        navigate(`/track/${number}`, { replace: true });
      }
    } catch (error) {
      console.error('Error tracking shipment:', error);
      if (error.response?.status === 404) {
        setNotFound(true);
      } else {
        toast.error(t('errors.serverError'));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleTrack();
  };

  const getStatusInfo = (status) => {
    const statusMap = {
      pending: {
        label: t('track.status.pending'),
        color: 'bg-yellow-500',
        bgColor: 'bg-yellow-100',
        textColor: 'text-yellow-700',
        icon: Clock,
        step: 1,
      },
      confirmed: {
        label: t('track.status.confirmed'),
        color: 'bg-blue-500',
        bgColor: 'bg-blue-100',
        textColor: 'text-blue-700',
        icon: CheckCircle,
        step: 2,
      },
      assigned: {
        label: t('track.status.assigned'),
        color: 'bg-purple-500',
        bgColor: 'bg-purple-100',
        textColor: 'text-purple-700',
        icon: Package,
        step: 2,
      },
      picked_up: {
        label: t('track.status.picked_up'),
        color: 'bg-indigo-500',
        bgColor: 'bg-indigo-100',
        textColor: 'text-indigo-700',
        icon: Package,
        step: 3,
      },
      in_transit: {
        label: t('track.status.in_transit'),
        color: 'bg-orange-500',
        bgColor: 'bg-orange-100',
        textColor: 'text-orange-700',
        icon: Truck,
        step: 4,
      },
      delivered: {
        label: t('track.status.delivered'),
        color: 'bg-green-500',
        bgColor: 'bg-green-100',
        textColor: 'text-green-700',
        icon: CheckCircle,
        step: 5,
      },
      cancelled: {
        label: t('track.status.cancelled'),
        color: 'bg-red-500',
        bgColor: 'bg-red-100',
        textColor: 'text-red-700',
        icon: AlertCircle,
        step: 0,
      },
    };
    return statusMap[status] || statusMap.pending;
  };

  const trackingSteps = [
    { label: direction === 'rtl' ? 'تم الطلب' : 'Requested', step: 1 },
    { label: direction === 'rtl' ? 'تم التأكيد' : 'Confirmed', step: 2 },
    { label: direction === 'rtl' ? 'تم الاستلام' : 'Picked Up', step: 3 },
    { label: direction === 'rtl' ? 'في الطريق' : 'In Transit', step: 4 },
    { label: direction === 'rtl' ? 'تم التسليم' : 'Delivered', step: 5 },
  ];

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString(language === 'ar' ? 'ar-SY' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20 md:py-28">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('track.title')}
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              {t('track.subtitle')}
            </p>

            {/* Search Form */}
            <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
              <div className="flex gap-2">
                <div className="relative flex-grow">
                  <Search className="absolute top-1/2 start-4 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder={t('track.placeholder')}
                    className="w-full ps-12 pe-4 py-4 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-300 outline-none"
                    dir="ltr"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-lg bg-white text-primary-500 hover:bg-gray-100 px-8"
                >
                  {loading ? (
                    <div className="spinner w-5 h-5 border-2 border-primary-500 border-t-transparent" />
                  ) : (
                    t('track.button')
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="spinner" />
            </div>
          ) : notFound ? (
            <div className="max-w-lg mx-auto text-center py-12">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-10 h-10 text-red-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {t('track.notFound')}
              </h2>
              <p className="text-gray-600">
                {direction === 'rtl' 
                  ? 'تأكد من رقم التتبع وحاول مرة أخرى' 
                  : 'Please check the tracking number and try again'}
              </p>
            </div>
          ) : shipment ? (
            <div className="max-w-4xl mx-auto">
              {/* Status Card */}
              <div className="card mb-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">
                      {direction === 'rtl' ? 'رقم التتبع' : 'Tracking Number'}
                    </p>
                    <p className="text-2xl font-bold text-primary-500 font-mono">
                      {shipment.trackingNumber}
                    </p>
                  </div>
                  <div className={`px-4 py-2 rounded-full ${getStatusInfo(shipment.status).bgColor}`}>
                    <span className={`font-semibold ${getStatusInfo(shipment.status).textColor}`}>
                      {getStatusInfo(shipment.status).label}
                    </span>
                  </div>
                </div>

                {/* Progress Steps */}
                {shipment.status !== 'cancelled' && (
                  <div className="relative">
                    <div className="flex justify-between mb-2">
                      {trackingSteps.map((step, index) => {
                        const currentStep = getStatusInfo(shipment.status).step;
                        const isCompleted = step.step <= currentStep;
                        const isCurrent = step.step === currentStep;
                        
                        return (
                          <div key={index} className="flex flex-col items-center flex-1">
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center z-10 ${
                                isCompleted
                                  ? 'bg-primary-500 text-white'
                                  : 'bg-gray-200 text-gray-400'
                              } ${isCurrent ? 'ring-4 ring-primary-200' : ''}`}
                            >
                              {isCompleted ? (
                                <CheckCircle className="w-5 h-5" />
                              ) : (
                                <span className="text-sm font-bold">{step.step}</span>
                              )}
                            </div>
                            <p className={`text-xs mt-2 text-center ${
                              isCompleted ? 'text-primary-500 font-medium' : 'text-gray-400'
                            }`}>
                              {step.label}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                    {/* Progress Line */}
                    <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 -z-0">
                      <div
                        className="h-full bg-primary-500 transition-all duration-500"
                        style={{
                          width: `${((getStatusInfo(shipment.status).step - 1) / 4) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Shipment Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="card">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary-500" />
                    {direction === 'rtl' ? 'تفاصيل الشحنة' : 'Shipment Details'}
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">
                        {direction === 'rtl' ? 'من' : 'From'}
                      </span>
                      <span className="font-medium text-gray-900">
                        {language === 'ar' 
                          ? shipment.pickupCity?.nameAr 
                          : shipment.pickupCity?.nameEn}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">
                        {direction === 'rtl' ? 'إلى' : 'To'}
                      </span>
                      <span className="font-medium text-gray-900">
                        {language === 'ar' 
                          ? shipment.destinationCity?.nameAr 
                          : shipment.destinationCity?.nameEn}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">
                        {direction === 'rtl' ? 'طريقة الشحن' : 'Shipping Method'}
                      </span>
                      <span className="font-medium text-gray-900">
                        {language === 'ar' 
                          ? shipment.shippingMethod?.nameAr 
                          : shipment.shippingMethod?.nameEn}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary-500" />
                    {direction === 'rtl' ? 'التواريخ' : 'Dates'}
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">
                        {direction === 'rtl' ? 'تاريخ الطلب' : 'Request Date'}
                      </span>
                      <span className="font-medium text-gray-900">
                        {formatDate(shipment.createdAt)}
                      </span>
                    </div>
                    {shipment.estimatedDelivery && (
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-500">
                          {direction === 'rtl' ? 'التسليم المتوقع' : 'Expected Delivery'}
                        </span>
                        <span className="font-medium text-gray-900">
                          {formatDate(shipment.estimatedDelivery)}
                        </span>
                      </div>
                    )}
                    {shipment.deliveredAt && (
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-500">
                          {direction === 'rtl' ? 'تاريخ التسليم' : 'Delivery Date'}
                        </span>
                        <span className="font-medium text-green-600">
                          {formatDate(shipment.deliveredAt)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-lg mx-auto text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                {direction === 'rtl' 
                  ? 'أدخل رقم التتبع للبحث عن شحنتك' 
                  : 'Enter tracking number to search for your shipment'}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Track;