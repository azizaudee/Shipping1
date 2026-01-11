import { Link } from 'react-router-dom';
import { Home, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguageStore } from '../store/useStore';

const NotFound = () => {
  const { direction } = useLanguageStore();
  const Arrow = direction === 'rtl' ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary-500 mb-4">404</h1>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          {direction === 'rtl' ? 'الصفحة غير موجودة' : 'Page Not Found'}
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          {direction === 'rtl' 
            ? 'عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.' 
            : 'Sorry, the page you are looking for does not exist or has been moved.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="btn btn-primary"
          >
            <Home className="w-5 h-5" />
            {direction === 'rtl' ? 'الرئيسية' : 'Home'}
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn btn-outline"
          >
            <Arrow className="w-5 h-5" />
            {direction === 'rtl' ? 'العودة' : 'Go Back'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;