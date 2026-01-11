import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  MapPin,
  X,
  Check,
  XCircle,
} from 'lucide-react';
import { useLanguageStore, useAdminStore } from '../../store/useStore';
import { citiesAPI } from '../../services/api';
import toast from 'react-hot-toast';

const Cities = () => {
  const { t } = useTranslation();
  const { direction } = useLanguageStore();
  const { cities, setCities } = useAdminStore();
  
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingCity, setEditingCity] = useState(null);
  const [formData, setFormData] = useState({
    nameAr: '',
    nameEn: '',
    active: true,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCities();
  }, []);

  const fetchCities = async () => {
    try {
      setLoading(true);
      const response = await citiesAPI.getAll();
      setCities(response.data.data.cities);
    } catch (error) {
      console.error('Error fetching cities:', error);
      toast.error(t('errors.serverError'));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (editingCity) {
        await citiesAPI.update(editingCity.id, formData);
        toast.success(direction === 'rtl' ? 'تم تحديث المدينة بنجاح' : 'City updated successfully');
      } else {
        await citiesAPI.create(formData);
        toast.success(direction === 'rtl' ? 'تم إنشاء المدينة بنجاح' : 'City created successfully');
      }
      setShowModal(false);
      resetForm();
      fetchCities();
    } catch (error) {
      console.error('Error saving city:', error);
      const message = error.response?.data?.message || t('errors.serverError');
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (cityId) => {
    if (!window.confirm(direction === 'rtl' ? 'هل أنت متأكد من حذف هذه المدينة؟' : 'Are you sure you want to delete this city?')) {
      return;
    }

    try {
      await citiesAPI.delete(cityId);
      toast.success(direction === 'rtl' ? 'تم حذف المدينة بنجاح' : 'City deleted successfully');
      fetchCities();
    } catch (error) {
      console.error('Error deleting city:', error);
      toast.error(t('errors.serverError'));
    }
  };

  const handleToggleActive = async (city) => {
    try {
      await citiesAPI.update(city.id, { active: !city.active });
      toast.success(direction === 'rtl' ? 'تم تحديث حالة المدينة' : 'City status updated');
      fetchCities();
    } catch (error) {
      console.error('Error updating city:', error);
      toast.error(t('errors.serverError'));
    }
  };

  const openEditModal = (city) => {
    setEditingCity(city);
    setFormData({
      nameAr: city.nameAr || city.name,
      nameEn: city.nameEn || city.name,
      active: city.active,
    });
    setShowModal(true);
  };

  const openCreateModal = () => {
    setEditingCity(null);
    resetForm();
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      nameAr: '',
      nameEn: '',
      active: true,
    });
  };

  const filteredCities = cities.filter(city => {
    const name = direction === 'rtl' ? (city.nameAr || city.name) : (city.nameEn || city.name);
    return name?.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">
          {t('admin.cities.title')}
        </h1>
        <button
          onClick={openCreateModal}
          className="btn btn-primary"
        >
          <Plus className="w-5 h-5" />
          {t('admin.cities.addCity')}
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={direction === 'rtl' ? 'بحث عن مدينة...' : 'Search cities...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>
      </div>

      {/* Cities Grid */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="spinner" />
          </div>
        ) : filteredCities.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <MapPin className="w-12 h-12 mb-4" />
            <p>{direction === 'rtl' ? 'لا توجد مدن' : 'No cities found'}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
            {filteredCities.map((city) => (
              <div
                key={city.id}
                className={`relative p-4 rounded-xl border-2 transition-all ${
                  city.active 
                    ? 'border-primary-200 bg-primary-50/50' 
                    : 'border-gray-200 bg-gray-50 opacity-60'
                }`}
              >
                {/* Status Badge */}
                <div className="absolute top-2 right-2">
                  <button
                    onClick={() => handleToggleActive(city)}
                    className={`p-1 rounded-full transition-colors ${
                      city.active 
                        ? 'bg-green-100 text-green-600 hover:bg-green-200' 
                        : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                    }`}
                    title={city.active ? (direction === 'rtl' ? 'نشط' : 'Active') : (direction === 'rtl' ? 'غير نشط' : 'Inactive')}
                  >
                    {city.active ? <Check className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  </button>
                </div>

                {/* City Info */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary-600" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {direction === 'rtl' ? (city.nameAr || city.name) : (city.nameEn || city.name)}
                    </h3>
                    <p className="text-sm text-gray-500 truncate">
                      {direction === 'rtl' ? (city.nameEn || city.name) : (city.nameAr || city.name)}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEditModal(city)}
                    className="flex-1 btn btn-outline btn-sm"
                  >
                    <Edit2 className="w-4 h-4" />
                    {direction === 'rtl' ? 'تعديل' : 'Edit'}
                  </button>
                  <button
                    onClick={() => handleDelete(city.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4 text-center">
          <p className="text-3xl font-bold text-primary-600">{cities.length}</p>
          <p className="text-sm text-gray-500">{direction === 'rtl' ? 'إجمالي المدن' : 'Total Cities'}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 text-center">
          <p className="text-3xl font-bold text-green-600">{cities.filter(c => c.active).length}</p>
          <p className="text-sm text-gray-500">{direction === 'rtl' ? 'المدن النشطة' : 'Active Cities'}</p>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">
                {editingCity 
                  ? (direction === 'rtl' ? 'تعديل المدينة' : 'Edit City')
                  : t('admin.cities.addCity')
                }
              </h2>
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Arabic Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {direction === 'rtl' ? 'الاسم بالعربية' : 'Arabic Name'} *
                </label>
                <input
                  type="text"
                  value={formData.nameAr}
                  onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                  className="input w-full"
                  dir="rtl"
                  required
                />
              </div>

              {/* English Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {direction === 'rtl' ? 'الاسم بالإنجليزية' : 'English Name'} *
                </label>
                <input
                  type="text"
                  value={formData.nameEn}
                  onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                  className="input w-full"
                  dir="ltr"
                  required
                />
              </div>

              {/* Active Status */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="active"
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <label htmlFor="active" className="text-sm font-medium text-gray-700">
                  {direction === 'rtl' ? 'نشط' : 'Active'}
                </label>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="btn btn-outline flex-1"
                >
                  {direction === 'rtl' ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary flex-1"
                >
                  {submitting ? (
                    <div className="spinner w-5 h-5" />
                  ) : editingCity ? (
                    direction === 'rtl' ? 'تحديث' : 'Update'
                  ) : (
                    direction === 'rtl' ? 'إنشاء' : 'Create'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cities;