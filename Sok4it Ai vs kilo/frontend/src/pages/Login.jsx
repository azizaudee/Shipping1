import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { Lock, Mail, Eye, EyeOff, Truck } from 'lucide-react';
import { useAuthStore, useLanguageStore } from '../store/useStore';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { setAuth } = useAuthStore();
  const { direction } = useLanguageStore();
  
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const from = location.state?.from?.pathname || '/admin';

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const response = await authAPI.login(data);
      const { token, user } = response.data.data;
      
      setAuth(user, token);
      toast.success(direction === 'rtl' ? 'تم تسجيل الدخول بنجاح' : 'Login successful');
      navigate(from, { replace: true });
    } catch (error) {
      console.error('Login error:', error);
      const message = error.response?.data?.messageAr || error.response?.data?.message || t('errors.serverError');
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center">
              <Truck className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold">
              <span className="text-primary-500">S</span>
              <span className="text-secondary-500">A</span>
              <span className="text-primary-500">R</span>
              <span className="text-black">S</span>
            </span>
          </Link>
        </div>

        {/* Login Card */}
        <div className="card">
          <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">
            {t('auth.login.title')}
          </h1>
          <p className="text-gray-500 text-center mb-8">
            {direction === 'rtl' 
              ? 'أدخل بياناتك للوصول إلى لوحة التحكم' 
              : 'Enter your credentials to access the dashboard'}
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="label">{t('auth.login.email')}</label>
              <div className="relative">
                <Mail className="absolute top-1/2 start-4 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  {...register('email', { 
                    required: t('errors.required'),
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: t('errors.invalidEmail'),
                    }
                  })}
                  className={`input ps-12 ${errors.email ? 'input-error' : ''}`}
                  placeholder="admin@sars.sy"
                  dir="ltr"
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="label">{t('auth.login.password')}</label>
              <div className="relative">
                <Lock className="absolute top-1/2 start-4 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', { required: t('errors.required') })}
                  className={`input ps-12 pe-12 ${errors.password ? 'input-error' : ''}`}
                  placeholder="••••••••"
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 end-4 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? (
                <div className="spinner w-5 h-5 border-2 border-white border-t-transparent" />
              ) : (
                t('auth.login.submit')
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-500 text-center mb-4">
              {direction === 'rtl' ? 'بيانات تجريبية للدخول:' : 'Demo credentials:'}
            </p>
            <div className="bg-gray-50 rounded-lg p-4 text-sm">
              <div className="flex justify-between mb-2">
                <span className="text-gray-500">
                  {direction === 'rtl' ? 'البريد:' : 'Email:'}
                </span>
                <code className="text-primary-500">admin@sars.sy</code>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">
                  {direction === 'rtl' ? 'كلمة المرور:' : 'Password:'}
                </span>
                <code className="text-primary-500">admin123456</code>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-gray-500 hover:text-primary-500 transition-colors"
          >
            {direction === 'rtl' ? '← العودة للرئيسية' : '← Back to Home'}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;