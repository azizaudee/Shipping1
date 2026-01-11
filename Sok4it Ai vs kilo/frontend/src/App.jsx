import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import { useLanguageStore } from './store/useStore';

// Layouts
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ShippingMethods from './pages/ShippingMethods';
import Cities from './pages/Cities';
import RequestShipping from './pages/RequestShipping';
import Contact from './pages/Contact';
import Track from './pages/Track';
import Login from './pages/Login';

// Admin Pages
import Dashboard from './pages/admin/Dashboard';
import AdminRequests from './pages/admin/Requests';
import AdminUsers from './pages/admin/Users';
import AdminCities from './pages/admin/Cities';
import AdminMethods from './pages/admin/Methods';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import NotFound from './pages/NotFound';

function App() {
  const { language, direction } = useLanguageStore();

  useEffect(() => {
    // Set initial language direction
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language, direction]);

  return (
    <Router>
      <Toaster
        position={direction === 'rtl' ? 'top-left' : 'top-right'}
        toastOptions={{
          duration: 4000,
          style: {
            fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Inter, sans-serif',
          },
          success: {
            style: {
              background: '#e8f5e9',
              color: '#1a5f2a',
            },
          },
          error: {
            style: {
              background: '#ffebee',
              color: '#c41e3a',
            },
          },
        }}
      />
      
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="shipping-methods" element={<ShippingMethods />} />
          <Route path="cities" element={<Cities />} />
          <Route path="request-shipping" element={<RequestShipping />} />
          <Route path="contact" element={<Contact />} />
          <Route path="track" element={<Track />} />
          <Route path="track/:trackingNumber" element={<Track />} />
          <Route path="login" element={<Login />} />
        </Route>

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="requests" element={<AdminRequests />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="cities" element={<AdminCities />} />
          <Route path="methods" element={<AdminMethods />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;