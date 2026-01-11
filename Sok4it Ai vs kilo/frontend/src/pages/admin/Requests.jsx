import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Search, 
  Filter, 
  Eye, 
  UserPlus, 
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  Package,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useLanguageStore, useAdminStore } from '../../store/useStore';
import { shippingAPI, usersAPI } from '../../services/api';
import toast from 'react-hot-toast';

const Requests = () => {
  const { t } = useTranslation();
  const { direction } = useLanguageStore();
  const { requests, setRequests, employees, setEmployees } = useAdminStore();
  
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assigningRequest, setAssigningRequest] = useState(null);

  useEffect(() => {
    fetchRequests();
    fetchEmployees();
  }, [currentPage, statusFilter]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: 10,
      };
      if (statusFilter !== 'all') {
        params.status = statusFilter;
      }
      const response = await shippingAPI.getAll(params);
      setRequests(response.data.data.requests);
      setTotalPages(response.data.data.pagination.totalPages);
    } catch (error) {
      console.error('Error fetching requests:', error);
      toast.error(t('errors.serverError'));
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await usersAPI.getAll({ role: 'employee' });
      setEmployees(response.data.data.users);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const handleStatusChange = async (requestId, newStatus) => {
    try {
      await shippingAPI.updateStatus(requestId, newStatus);
      toast.success(direction === 'rtl' ? 'تم تحديث الحالة بنجاح' : 'Status updated successfully');
      fetchRequests();
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error(t('errors.serverError'));
    }
  };

  const handleAssign = async (requestId, employeeId) => {
    try {
      await shippingAPI.assign(requestId, employeeId);
      toast.success(direction === 'rtl' ? 'تم تعيين الموظف بنجاح' : 'Employee assigned successfully');
      setShowAssignModal(false);
      setAssigningRequest(null);
      fetchRequests();
    } catch (error) {
      console.error('Error assigning employee:', error);
      toast.error(t('errors.serverError'));
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: Clock },
      assigned: { color: 'bg-purple-100 text-purple-800', icon: UserPlus },
      in_transit: { color: 'bg-orange-100 text-orange-800', icon: Truck },
      delivered: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
      cancelled: { color: 'bg-red-100 text-red-800', icon: XCircle },
    };
    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;
    
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
        <Icon className="w-3 h-3" />
        {t(`admin.requests.statuses.${status}`)}
      </span>
    );
  };

  const filteredRequests = requests.filter(request => {
    const matchesSearch = 
      request.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.customerEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.trackingNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">
          {t('admin.requests.title')}
        </h1>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={direction === 'rtl' ? 'بحث بالاسم أو البريد أو رقم التتبع...' : 'Search by name, email, or tracking number...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>
          
          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="input"
            >
              <option value="all">{direction === 'rtl' ? 'جميع الحالات' : 'All Statuses'}</option>
              <option value="pending">{t('admin.requests.statuses.pending')}</option>
              <option value="assigned">{t('admin.requests.statuses.assigned')}</option>
              <option value="in_transit">{t('admin.requests.statuses.in_transit')}</option>
              <option value="delivered">{t('admin.requests.statuses.delivered')}</option>
              <option value="cancelled">{t('admin.requests.statuses.cancelled')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="spinner" />
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <Package className="w-12 h-12 mb-4" />
            <p>{direction === 'rtl' ? 'لا توجد طلبات' : 'No requests found'}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {direction === 'rtl' ? 'رقم التتبع' : 'Tracking #'}
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {direction === 'rtl' ? 'العميل' : 'Customer'}
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {direction === 'rtl' ? 'المسار' : 'Route'}
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {direction === 'rtl' ? 'الحالة' : 'Status'}
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {direction === 'rtl' ? 'الموظف' : 'Employee'}
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {direction === 'rtl' ? 'الإجراءات' : 'Actions'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredRequests.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="font-mono text-sm text-primary-600">
                        {request.trackingNumber}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div>
                        <p className="font-medium text-gray-900">{request.customerName}</p>
                        <p className="text-sm text-gray-500">{request.customerEmail}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm">
                        <p className="text-gray-900">{request.pickupCity?.name}</p>
                        <p className="text-gray-500">→ {request.destinationCity?.name}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      {getStatusBadge(request.status)}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      {request.assignedEmployee ? (
                        <span className="text-sm text-gray-900">
                          {request.assignedEmployee.name}
                        </span>
                      ) : (
                        <span className="text-sm text-gray-400">
                          {direction === 'rtl' ? 'غير معين' : 'Not assigned'}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedRequest(request);
                            setShowModal(true);
                          }}
                          className="p-2 text-gray-500 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-colors"
                          title={direction === 'rtl' ? 'عرض التفاصيل' : 'View Details'}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setAssigningRequest(request);
                            setShowAssignModal(true);
                          }}
                          className="p-2 text-gray-500 hover:text-purple-500 hover:bg-purple-50 rounded-lg transition-colors"
                          title={direction === 'rtl' ? 'تعيين موظف' : 'Assign Employee'}
                        >
                          <UserPlus className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              {direction === 'rtl' 
                ? `صفحة ${currentPage} من ${totalPages}`
                : `Page ${currentPage} of ${totalPages}`
              }
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                {direction === 'rtl' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                {direction === 'rtl' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* View Details Modal */}
      {showModal && selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">
                {direction === 'rtl' ? 'تفاصيل الطلب' : 'Request Details'}
              </h2>
              <button
                onClick={() => {
                  setShowModal(false);
                  setSelectedRequest(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Tracking Number */}
              <div className="bg-primary-50 rounded-xl p-4 text-center">
                <p className="text-sm text-gray-500 mb-1">
                  {direction === 'rtl' ? 'رقم التتبع' : 'Tracking Number'}
                </p>
                <p className="text-2xl font-mono font-bold text-primary-600">
                  {selectedRequest.trackingNumber}
                </p>
              </div>

              {/* Customer Info */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">
                  {direction === 'rtl' ? 'معلومات العميل' : 'Customer Information'}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">{direction === 'rtl' ? 'الاسم' : 'Name'}</p>
                    <p className="font-medium">{selectedRequest.customerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{direction === 'rtl' ? 'البريد' : 'Email'}</p>
                    <p className="font-medium">{selectedRequest.customerEmail}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{direction === 'rtl' ? 'الهاتف' : 'Phone'}</p>
                    <p className="font-medium">{selectedRequest.phone}</p>
                  </div>
                </div>
              </div>

              {/* Shipping Info */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">
                  {direction === 'rtl' ? 'معلومات الشحن' : 'Shipping Information'}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">{direction === 'rtl' ? 'من' : 'From'}</p>
                    <p className="font-medium">{selectedRequest.pickupCity?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{direction === 'rtl' ? 'إلى' : 'To'}</p>
                    <p className="font-medium">{selectedRequest.destinationCity?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{direction === 'rtl' ? 'طريقة الشحن' : 'Method'}</p>
                    <p className="font-medium">{selectedRequest.shippingMethod?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{direction === 'rtl' ? 'الحالة' : 'Status'}</p>
                    {getStatusBadge(selectedRequest.status)}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">
                  {direction === 'rtl' ? 'الوصف' : 'Description'}
                </h3>
                <p className="text-gray-600 bg-gray-50 rounded-xl p-4">
                  {selectedRequest.description || (direction === 'rtl' ? 'لا يوجد وصف' : 'No description')}
                </p>
              </div>

              {/* Status Update */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">
                  {direction === 'rtl' ? 'تحديث الحالة' : 'Update Status'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['pending', 'assigned', 'in_transit', 'delivered', 'cancelled'].map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(selectedRequest.id, status)}
                      disabled={selectedRequest.status === status}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        selectedRequest.status === status
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {t(`admin.requests.statuses.${status}`)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Assign Employee Modal */}
      {showAssignModal && assigningRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">
                {direction === 'rtl' ? 'تعيين موظف' : 'Assign Employee'}
              </h2>
              <button
                onClick={() => {
                  setShowAssignModal(false);
                  setAssigningRequest(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                {direction === 'rtl' 
                  ? `تعيين موظف للطلب: ${assigningRequest.trackingNumber}`
                  : `Assign employee to request: ${assigningRequest.trackingNumber}`
                }
              </p>
              <div className="space-y-2">
                {employees.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">
                    {direction === 'rtl' ? 'لا يوجد موظفين' : 'No employees available'}
                  </p>
                ) : (
                  employees.map((employee) => (
                    <button
                      key={employee.id}
                      onClick={() => handleAssign(assigningRequest.id, employee.id)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-colors ${
                        assigningRequest.assignedEmployeeId === employee.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="text-start">
                        <p className="font-medium text-gray-900">{employee.name}</p>
                        <p className="text-sm text-gray-500">{employee.email}</p>
                      </div>
                      {assigningRequest.assignedEmployeeId === employee.id && (
                        <CheckCircle className="w-5 h-5 text-primary-500" />
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Requests;