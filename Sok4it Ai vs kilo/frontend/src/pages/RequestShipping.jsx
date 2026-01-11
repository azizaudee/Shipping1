import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { Package, CheckCircle, CreditCard, Banknote } from 'lucide-react';
import { useLanguageStore, useShippingStore } from '../store/useStore';
import { citiesAPI, shippingMethodsAPI, shippingAPI, paymentsAPI } from '../services/api';
import toast from 'react-hot-toast';

const RequestShipping = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const { language, direction } = useLanguageStore();
  const { cities, setCities, shippingMethods, setShippingMethods } = useShippingStore();
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [createdRequest, setCreatedRequest] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cash');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm();

  const selectedMethodId = watch('shippingMethodId');
  const selectedMethod = shippingMethods.find(m => m.id === selectedMethodId);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    // Pre-fill from URL params
    const methodId = searchParams.get('method');
    const pickupId = searchParams.get('pickup');
    
    if (methodId) setValue('shippingMethodId', methodId);
    if (pickupId) setValue('pickupCityId', pickupId);
  }, [searchParams, setValue]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [citiesRes, methodsRes] = await Promise.all([
        citiesAPI.getAll({ active: 'true' }),
        shippingMethodsAPI.getAll({ active: 'true' }),
      ]);
      setCities(citiesRes.data.data.cities);
      setShippingMethods(methodsRes.data.data.methods);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error(t('errors.serverError'));
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      setSubmitting(true);
      
      // Create shipping request
      const response = await shippingAPI.create(data);
      const request = response.data.data.request;
      
      // Handle payment method
      if (paymentMethod === 'cash') {
        await paymentsAPI.setCashOnDelivery(request.id);
      }
      // PayPal would be handled separately with PayPal SDK
      
      setCreatedRequest(request);
      setSuccess(true);
      toast.success(direction === 'rtl' ? 'تم إرسال طلبك بنجاح!' : 'Your request has been submitted successfully!');
    } catch (error) {
      console.error('Error submitting request:', error);
      const message = error.response?.data?.messageAr || error.response?.data?.message || t('errors.serverError');
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat(language === 'ar' ? 'ar-SY' : 'en-US').format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner" />
      </div>
    );
  }

  if (success && createdRequest) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="container-custom">
          <div className="max-w-lg mx-auto">
            <div className="card text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {t('shipping.success.title')}
              </h1>
              <p className="text-gray-600 mb-6">
                {t('shipping.success.message')}
              </p>
              
              <div className="bg-primary-50 rounded-xl p-6 mb-6">
                <p className="text-sm text-gray-600 mb-2">
                  {t('shipping.success.trackingNumber')}
                </p>
                <p className="text-2xl font-bold text-primary-500 font-mono">
                  {createdRequest.trackingNumber}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to={`/track/${createdRequest.trackingNumber}`}
                  className="btn btn-primary flex-1"
                >
                  {t('shipping.success.trackButton')}
                </Link>
                <Link
                  to="/"
                  className="btn btn-outline flex-1"
                >
                  {t('nav.home')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero text-white py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {t('shipping.title')}
            </h1>
            <p className="text-lg text-primary-100">
              {t('shipping.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Customer Information */}
              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary-500 text-white rounded-lg flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  {t('shipping.form.customerInfo')}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="label">{t('shipping.form.fullName')} *</label>
                    <input
                      type="text"
                      {...register('customerName', { required: t('errors.required') })}
                      className={`input ${errors.customerName ? 'input-error' : ''}`}
                    />
                    {errors.customerName && (
                      <p className="text-red-500 text-sm mt-1">{errors.customerName.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="label">{t('shipping.form.phone')} *</label>
                    <input
                      type="tel"
                      {...register('customerPhone', { required: t('errors.required') })}
                      className={`input ${errors.customerPhone ? 'input-error' : ''}`}
                      dir="ltr"
                    />
                    {errors.customerPhone && (
                      <p className="text-red-500 text-sm mt-1">{errors.customerPhone.message}</p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="label">{t('shipping.form.email')} *</label>
                    <input
                      type="email"
                      {...register('customerEmail', { 
                        required: t('errors.required'),
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: t('errors.invalidEmail'),
                        }
                      })}
                      className={`input ${errors.customerEmail ? 'input-error' : ''}`}
                      dir="ltr"
                    />
                    {errors.customerEmail && (
                      <p className="text-red-500 text-sm mt-1">{errors.customerEmail.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Shipping Information */}
              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary-500 text-white rounded-lg flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  {t('shipping.form.shippingInfo')}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="label">{t('shipping.form.pickupCity')} *</label>
                    <select
                      {...register('pickupCityId', { required: t('errors.required') })}
                      className={`input ${errors.pickupCityId ? 'input-error' : ''}`}
                    >
                      <option value="">{t('shipping.form.selectCity')}</option>
                      {cities.map((city) => (
                        <option key={city.id} value={city.id}>
                          {language === 'ar' ? city.nameAr : city.nameEn}
                        </option>
                      ))}
                    </select>
                    {errors.pickupCityId && (
                      <p className="text-red-500 text-sm mt-1">{errors.pickupCityId.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="label">{t('shipping.form.destinationCity')} *</label>
                    <select
                      {...register('destinationCityId', { required: t('errors.required') })}
                      className={`input ${errors.destinationCityId ? 'input-error' : ''}`}
                    >
                      <option value="">{t('shipping.form.selectCity')}</option>
                      {cities.map((city) => (
                        <option key={city.id} value={city.id}>
                          {language === 'ar' ? city.nameAr : city.nameEn}
                        </option>
                      ))}
                    </select>
                    {errors.destinationCityId && (
                      <p className="text-red-500 text-sm mt-1">{errors.destinationCityId.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="label">{t('shipping.form.pickupAddress')}</label>
                    <input
                      type="text"
                      {...register('pickupAddress')}
                      className="input"
                    />
                  </div>

                  <div>
                    <label className="label">{t('shipping.form.destinationAddress')}</label>
                    <input
                      type="text"
                      {...register('destinationAddress')}
                      className="input"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="label">{t('shipping.form.shippingMethod')} *</label>
                    <select
                      {...register('shippingMethodId', { required: t('errors.required') })}
                      className={`input ${errors.shippingMethodId ? 'input-error' : ''}`}
                    >
                      <option value="">{t('shipping.form.selectMethod')}</option>
                      {shippingMethods.map((method) => (
                        <option key={method.id} value={method.id}>
                          {language === 'ar' ? method.nameAr : method.nameEn} - {formatPrice(method.price)} {direction === 'rtl' ? 'ل.س' : 'SYP'}
                        </option>
                      ))}
                    </select>
                    {errors.shippingMethodId && (
                      <p className="text-red-500 text-sm mt-1">{errors.shippingMethodId.message}</p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="label">{t('shipping.form.description')}</label>
                    <textarea
                      {...register('description')}
                      rows={4}
                      className="input"
                      placeholder={t('shipping.form.descriptionPlaceholder')}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary-500 text-white rounded-lg flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  {t('shipping.form.payment')}
                </h2>

                {selectedMethod && (
                  <div className="bg-primary-50 rounded-xl p-4 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">
                        {direction === 'rtl' ? 'المبلغ المطلوب:' : 'Amount Due:'}
                      </span>
                      <span className="text-2xl font-bold text-primary-500">
                        {formatPrice(selectedMethod.price)} {direction === 'rtl' ? 'ل.س' : 'SYP'}
                      </span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'cash'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        paymentMethod === 'cash' ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-500'
                      }`}>
                        <Banknote className="w-5 h-5" />
                      </div>
                      <div className="text-start">
                        <p className="font-semibold text-gray-900">{t('shipping.form.cash')}</p>
                        <p className="text-sm text-gray-500">
                          {direction === 'rtl' ? 'ادفع عند استلام الشحنة' : 'Pay when you receive'}
                        </p>
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'paypal'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        paymentMethod === 'paypal' ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-500'
                      }`}>
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div className="text-start">
                        <p className="font-semibold text-gray-900">{t('shipping.form.paypal')}</p>
                        <p className="text-sm text-gray-500">
                          {direction === 'rtl' ? 'دفع آمن عبر الإنترنت' : 'Secure online payment'}
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary btn-lg min-w-[200px]"
                >
                  {submitting ? (
                    <div className="spinner w-5 h-5 border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <Package className="w-5 h-5" />
                      {t('shipping.form.submitRequest')}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RequestShipping;