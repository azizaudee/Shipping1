import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Auth Store
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      
      setAuth: (user, token) => {
        set({ user, token, isAuthenticated: true });
        localStorage.setItem('token', token);
      },
      
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
        localStorage.removeItem('token');
      },
      
      updateUser: (userData) => {
        set({ user: { ...get().user, ...userData } });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
);

// Language Store
export const useLanguageStore = create(
  persist(
    (set) => ({
      language: 'ar',
      direction: 'rtl',
      
      setLanguage: (lang) => {
        const dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
        document.documentElement.dir = dir;
        set({ language: lang, direction: dir });
      },
      
      toggleLanguage: () => {
        set((state) => {
          const newLang = state.language === 'ar' ? 'en' : 'ar';
          const newDir = newLang === 'ar' ? 'rtl' : 'ltr';
          document.documentElement.lang = newLang;
          document.documentElement.dir = newDir;
          return { language: newLang, direction: newDir };
        });
      },
    }),
    {
      name: 'language-storage',
    }
  )
);

// UI Store
export const useUIStore = create((set) => ({
  isSidebarOpen: false,
  isMobileMenuOpen: false,
  isLoading: false,
  
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
  
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  setMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),
  
  setLoading: (isLoading) => set({ isLoading }),
}));

// Shipping Request Store
export const useShippingStore = create((set) => ({
  cities: [],
  shippingMethods: [],
  currentRequest: null,
  
  setCities: (cities) => set({ cities }),
  setShippingMethods: (methods) => set({ shippingMethods: methods }),
  setCurrentRequest: (request) => set({ currentRequest: request }),
  clearCurrentRequest: () => set({ currentRequest: null }),
}));

// Admin Store
export const useAdminStore = create((set) => ({
  stats: null,
  requests: [],
  users: [],
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
  filters: {
    status: '',
    search: '',
  },
  
  setStats: (stats) => set({ stats }),
  setRequests: (requests) => set({ requests }),
  setUsers: (users) => set({ users }),
  setPagination: (pagination) => set({ pagination }),
  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  resetFilters: () => set({ filters: { status: '', search: '' } }),
}));