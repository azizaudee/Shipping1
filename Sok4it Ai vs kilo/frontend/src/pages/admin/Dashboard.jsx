import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Package, 
  Clock, 
  CheckCircle, 
  Truck, 
  TrendingUp,
  Calendar,
  ArrowUpRight,
} from 'lucide-react';
import { useLanguageStore, useAdminStore } from '../../store/useStore';
import { shippingAPI } from '../../services/api';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { t } = useTranslation();
  const { direction } = useLanguageStore();
  const { stats, setStats } = useAdminStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await shippingAPI.getStats();
      setStats(response.data.data.stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
      toast.error(t('errors.serverError'));
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: t('admin.dashboard.stats.totalRequests'),
      value: stats?.total || 0,
      icon: Package,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-500',
    },
    {
      title: t('admin.dashboard.stats.pendingRequests'),
      value: stats?.pending || 0,
      icon: Clock,
      color: 'bg-yellow-500',
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-500',
    },
    {
      title: t('admin.dashboard.stats.todayRequests'),
      value: stats?.today || 0,
      icon: Calendar,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-500',
    },
    {
      title: t('admin.dashboard.stats.deliveredRequests'),
      value: stats?.delivered || 0,
      icon: CheckCircle,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-500',
    },
  ];

  const quickStats = [
    { label: direction === 'rtl' ? 'تم التعيين' : 'Assigned', value: stats?.assigned || 0, color: 'text-purple-500' },
    { label: direction === 'rtl' ? 'في الطريق' : 'In Transit', value: stats?.inTransit || 0, color: 'text-orange-500' },
    { label: direction === 'rtl' ? 'ملغي' : 'Cancelled', value: stats?.cancelled || 0, color: 'text-red-500' },
    { label: direction === 'rtl' ? 'هذا الشهر' : 'This Month', value: stats?.thisMonth || 0, color: 'text-blue-500' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">
          {t('admin.dashboard.title')}
        </h1>
        <button
          onClick={fetchStats}
          className="btn btn-outline btn-sm"
        >
          <TrendingUp className="w-4 h-4" />
          {direction === 'rtl' ? 'تحديث' : 'Refresh'}
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats & Actions */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Stats */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {direction === 'rtl' ? 'إحصائيات سريعة' : 'Quick Stats'}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickStats.map((stat, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {direction === 'rtl' ? 'إجراءات سريعة' : 'Quick Actions'}
          </h2>
          <div className="space-y-3">
            <Link
              to="/admin/requests"
              className="flex items-center justify-between p-4 bg-primary-50 rounded-xl hover:bg-primary-100 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-primary-500" />
                <span className="font-medium text-gray-900">
                  {t('admin.requests.title')}
                </span>
              </div>
              <ArrowUpRight className="w-5 h-5 text-primary-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
            <Link
              to="/admin/users"
              className="flex items-center justify-between p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-blue-500" />
                <span className="font-medium text-gray-900">
                  {t('admin.users.title')}
                </span>
              </div>
              <ArrowUpRight className="w-5 h-5 text-blue-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          {direction === 'rtl' ? 'نظرة عامة على الحالات' : 'Status Overview'}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: direction === 'rtl' ? 'معلق' : 'Pending', value: stats?.pending || 0, color: 'bg-yellow-500' },
            { label: direction === 'rtl' ? 'تم التعيين' : 'Assigned', value: stats?.assigned || 0, color: 'bg-purple-500' },
            { label: direction === 'rtl' ? 'في الطريق' : 'In Transit', value: stats?.inTransit || 0, color: 'bg-orange-500' },
            { label: direction === 'rtl' ? 'تم التسليم' : 'Delivered', value: stats?.delivered || 0, color: 'bg-green-500' },
            { label: direction === 'rtl' ? 'ملغي' : 'Cancelled', value: stats?.cancelled || 0, color: 'bg-red-500' },
            { label: direction === 'rtl' ? 'الإجمالي' : 'Total', value: stats?.total || 0, color: 'bg-gray-500' },
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className={`w-full h-2 ${item.color} rounded-full mb-2`} />
              <p className="text-2xl font-bold text-gray-900">{item.value}</p>
              <p className="text-sm text-gray-500">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;