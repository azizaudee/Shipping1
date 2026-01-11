import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  Truck,
  X,
  Check,
  XCircle,
  DollarSign,
  Clock,
} from 'lucide-react';
import { useLanguageStore, useAdminStore } from '../../store/useStore';
import { shippingMethodsAPI } from '../../services/api';
import toast from 'react-hot-toast';

const Methods = () => {
  const { t } = useTranslation();
  const { direction } = useLanguageStore();
  const { shippingMethods, setShippingMethods } = useAdminStore();
  
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingMethod, setEditingMethod] = useState(null);
  const [formData, setFormData] = useState({
    nameAr: '',
    nameEn: '',
    descriptionAr: '',
    descriptionEn: '',
    price: '',
    estimatedDays: '',
    active: true,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchMethods();
  }, []);

  const fetchMethods = async () => {
    try {
      setLoading(true);
      const response = await shippingMethodsAPI.getAll();
      setShippingMethods(response.data.data.methods);
    } catch (error) {
      console.error('Error fetching methods:', error);
      toast.error(t('errors.serverError'));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const data = {
        ...formData,
        price: parseFloat(formData.price),
        estimatedDays: parseInt(formData.estimatedDays),
      };

      if (editingMethod) {
        await shippingMethodsAPI.update(editingMethod.id, data);
        toast.success(direction === 'rtl' ? 'تم تحديث طريقة الشحن بنجاح' : 'Shipping method updated successfully');
      } else {
        await shippingMethodsAPI.create(data);
        toast.success(direction === 'rtl' ? 'تم إنشاء طريقة الشحن بنجاح' : 'Shipping method created successfully');
      }
      setShowModal(false);
      resetForm();
      fetchMethods();
    } catch (error) {
      console.error('Error saving method:', error);
      const message = error.response?.data?.message || t('errors.serverError');
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (methodId) => {
    if (!window.confirm(direction === 'rtl' ? 'هل أنت متأكد من حذف طريقة الشحن هذه؟' : 'Are you sure you want to delete this shipping method?')) {
      return;
    }

    try {
      await shippingMethodsAPI.delete(methodId);
      toast.success(direction === 'rtl' ? 'تم حذف طريقة الشحن بنجاح' : 'Shipping method deleted successfully');
      fetchMethods();
    } catch (error) {
      console.error('Error deleting method:', error);
      toast.error(t('errors.serverError'));
    }
  };

  const handleToggleActive = async (method) => {
    try {
      await shippingMethodsAPI.update(method.id, { active: !method.active });
      toast.success(direction === 'rtl' ? 'تم تحديث حالة طريقة الشحن' : 'Shipping method status updated');
      fetchMethods();
    } catch (error) {
      console.error('Error updating method:', error);
      toast.error(t('errors.serverError'));
    }
  };

  const openEditModal = (method) => {
    setEditingMethod(method);
    setFormData({
      nameAr: method.nameAr || method.name,
      nameEn: method.nameEn || method.name,
      descriptionAr: method.descriptionAr || method.description || '',
      descriptionEn: method.descriptionEn || method.description || '',
      price: method.price?.toString() || '',
      estimatedDays: method.estimatedDays?.toString() || '',
      active: method.active,
    });
    setShowModal(true);
  };

  const openCreateModal = () => {
    setEditingMethod(null);
    resetForm();
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      nameAr: '',
      nameEn: '',
      descriptionAr: '',
      descriptionEn: '',
      price: '',
      estimatedDays: '',
      active: true,
    });
  };

  const filteredMethods = shippingMethods.filter(method => {
    const name = direction === 'rtl' ? (method.nameAr || method.name) : (method.nameEn || method.name);
    return name?.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">
          {t('admin.methods.title')}
        </h1>
        <button
          onClick={openCreateModal}
          className="btn btn-primary"
        >
          <Plus className="w-5 h-5" />
          {t('admin.methods.addMethod')}
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={direction === 'rtl' ? 'بحث عن طريقة شحن...' : 'Search shipping methods...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>
      </div>

      {/* Methods Grid */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="spinner" />
          </div>
        ) : filteredMethods.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <Truck className="w-12 h-12 mb-4" />
            <p>{direction === 'rtl' ? 'لا توجد طرق شحن' : 'No shipping methods found'}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {filteredMethods.map((method) => (
              <div
                key={method.id}
                className={`relative p-6 rounded-xl border-2 transition-all ${
                  method.active 
                    ? 'border-primary-200 bg-white' 
                    : 'border-gray-200 bg-gray-50 opacity-60'
                }`}
              >
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <button
                    onClick={() => handleToggleActive(method)}
                    className={`p-1 rounded-full transition-colors ${
                      method.active 
                        ? 'bg-green-100 text-green-600 hover:bg-green-200' 
                        : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                    }`}
                    title={method.active ? (direction === 'rtl' ? 'نشط' : 'Active') : (direction === 'rtl' ? 'غير نشط' : 'Inactive')}
                  >
                    {method.active ? <Check className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  </button>
                </div>

                {/* Method Info */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Truck className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg">
                      {direction === 'rtl' ? (method.nameAr || method.name) : (method.nameEn || method.name)}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {direction === 'rtl' 
                        ? (method.descriptionAr || method.description || 'لا يوجد وصف')
                        : (method.descriptionEn || method.description || 'No description')
                      }
                    </p>
                  </div>
                </div>

                {/* Price & Time */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    <span className="font-semibold">{method.price} SYP</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>
                      {method.estimatedDays} {direction === 'rtl' ? 'أيام' : 'days'}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEditModal(method)}
                    className="flex-1 btn btn-outline btn-sm"
                  >
                    <Edit2 className="w-4 h-4" />
                    {direction === 'rtl' ? 'تعديل' : 'Edit'}
                  </button>
                  <button
                    onClick={() => handleDelete(method.id)}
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
          <p className="text-3xl font-bold text-primary-600">{shippingMethods.length}</p>
          <p className="text-sm text-gray-500">{direction === 'rtl' ? 'إجمالي الطرق' : 'Total Methods'}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 text-center">
          <p className="text-3xl font-bold text-green-600">{shippingMethods.filter(m => m.active).length}</p>
          <p className="text-sm text-gray-500">{direction === 'rtl' ? 'الطرق النشطة' : 'Active Methods'}</p>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">
                {editingMethod 
                  ? (direction === 'rtl' ? 'تعديل طريقة الشحن' : 'Edit Shipping Method')
                  : t('admin.methods.addMethod')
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

              {/* Arabic Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {direction === 'rtl' ? 'الوصف بالعربية' : 'Arabic Description'}
                </label>
                <textarea
                  value={formData.descriptionAr}
                  onChange={(e) => setFormData({ ...formData, descriptionAr: e.target.value })}
                  className="input w-full"
                  rows={2}
                  dir="rtl"
                />
              </div>

              {/* English Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {direction === 'rtl' ? 'الوصف بالإنجليزية' : 'English Description'}
                </label>
                <textarea
                  value={formData.descriptionEn}
                  onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                  className="input w-full"
                  rows={2}
                  dir="ltr"
                />
              </div>

              {/* Price & Estimated Days */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {direction === 'rtl' ? 'السعر (ل.س)' : 'Price (SYP)'} *
                  </label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="input w-full"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {direction === 'rtl' ? 'الأيام المتوقعة' : 'Estimated Days'} *
                  </label>
                  <input
                    type="number"
                    value={formData.estimatedDays}
                    onChange={(e) => setFormData({ ...formData, estimatedDays: e.target.value })}
                    className="input w-full"
                    min="1"
                    required
                  />
                </div>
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
                  ) : editingMethod ? (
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

export default Methods;