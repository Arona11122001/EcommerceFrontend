import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';

import { store } from './store';
import { lightTheme, darkTheme } from './theme';
import { loadCartFromStorage } from './store/slices/cartSlice';
import { getCurrentUser } from './store/slices/authSlice';

// Import des composants principaux
import Navbar from './components/common/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ProfilePage from './pages/ProfilePage';

// Import des composants admin
import AdminDashboard from './components/admin/AdminDashboard';
import ModernAdminDashboard from './components/admin/ModernAdminDashboard';
import AdminProducts from './components/admin/AdminProducts';
import AdminUsers from './components/admin/AdminUsers';
import AdminOrders from './components/admin/AdminOrders';
import AdminCategories from './components/admin/AdminCategories';

// Import des composants vendeur
import SellerDashboard from './components/seller/SellerDashboardNew';
import SellerProducts from './components/seller/SellerProductsNew';
import SellerOrders from './components/seller/SellerOrdersNew';

// Composant de protection de route
const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { isAuthenticated, user } = useSelector(state => state.auth);
  
  // Vérifier le localStorage aussi
  const token = localStorage.getItem('authToken');
  const userInfo = localStorage.getItem('userInfo');
  
  console.log('🔐 ProtectedRoute Debug:', {
    isAuthenticated,
    user,
    requiredRole,
    userRole: user?.role,
    roleMatch: user?.role === requiredRole,
    localStorage: {
      token: token ? 'Présent' : 'Absent',
      userInfo: userInfo ? 'Présent' : 'Absent'
    }
  });
  
  if (!isAuthenticated) {
    console.log('❌ Non authentifié - Redirection vers /login');
    console.log('💾 localStorage token:', token ? 'Présent' : 'Absent');
    console.log('💾 localStorage userInfo:', userInfo ? 'Présent' : 'Absent');
    return <Navigate to="/login" />;
  }
  
  if (requiredRole && user?.role !== requiredRole) {
    console.log(`❌ Rôle incorrect - Attendu: ${requiredRole}, Reçu: ${user?.role} - Redirection vers /`);
    return <Navigate to="/" />;
  }
  
  console.log('✅ Accès autorisé');
  return children;
};

// Composant principal de l'application
const AppContent = () => {
  const dispatch = useDispatch();
  const { darkMode } = useSelector(state => state.theme);
  const { isAuthenticated, user } = useSelector(state => state.auth);
  
  useEffect(() => {
    // Charger le panier depuis localStorage
    dispatch(loadCartFromStorage());
    
    // Charger l'utilisateur actuel si un token existe
    const token = localStorage.getItem('authToken');
    const userInfo = localStorage.getItem('userInfo');
    
    console.log('🔄 Initialisation App:', {
      token: token ? 'Présent' : 'Absent',
      userInfo: userInfo ? 'Présent' : 'Absent',
      currentUser: user,
      isAuthenticated
    });
    
    if (token && userInfo && !user) {
      try {
        const userData = JSON.parse(userInfo);
        console.log('👤 Restauration utilisateur depuis localStorage:', userData);
        dispatch({ 
          type: 'auth/setUser', 
          payload: userData 
        });
        // Forcer aussi l'authentification
        dispatch({ 
          type: 'auth/login/fulfilled', 
          payload: {
            ...userData,
            token: token
          }
        });
      } catch (error) {
        console.error('❌ Erreur parsing user info:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('userInfo');
      }
    }
  }, [dispatch, user]);
  
  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Router>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          
          <AnimatePresence mode="wait">
            <motion.main
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              style={{ flex: 1 }}
            >
              <Routes>
                {/* Routes publiques */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/cart" element={<CartPage />} />
                
                {/* Routes protégées */}
                <Route path="/checkout" element={
                  <ProtectedRoute>
                    <CheckoutPage />
                  </ProtectedRoute>
                } />
                <Route path="/profile" element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                } />
                
                {/* Routes Admin */}
                <Route path="/admin" element={
                  <ProtectedRoute requiredRole="ADMIN">
                    <ModernAdminDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/admin/dashboard" element={
                  <ProtectedRoute requiredRole="ADMIN">
                    <ModernAdminDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/admin/products" element={
                  <ProtectedRoute requiredRole="ADMIN">
                    <AdminProducts />
                  </ProtectedRoute>
                } />
                <Route path="/admin/users" element={
                  <ProtectedRoute requiredRole="ADMIN">
                    <AdminUsers />
                  </ProtectedRoute>
                } />
                <Route path="/admin/orders" element={
                  <ProtectedRoute requiredRole="ADMIN">
                    <AdminOrders />
                  </ProtectedRoute>
                } />
                <Route path="/admin/categories" element={
                  <ProtectedRoute requiredRole="ADMIN">
                    <AdminCategories />
                  </ProtectedRoute>
                } />
                
                {/* Routes Vendeur */}
                <Route path="/seller" element={
                  <ProtectedRoute requiredRole="SELLER">
                    <SellerDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/seller/dashboard" element={
                  <ProtectedRoute requiredRole="SELLER">
                    <SellerDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/seller/products" element={
                  <ProtectedRoute requiredRole="SELLER">
                    <SellerProducts />
                  </ProtectedRoute>
                } />
                <Route path="/seller/orders" element={
                  <ProtectedRoute requiredRole="SELLER">
                    <SellerOrders />
                  </ProtectedRoute>
                } />
                
                {/* Route par défaut */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </motion.main>
          </AnimatePresence>
        </div>
      </Router>
    </ThemeProvider>
  );
};

// Composant racine avec Provider Redux
function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
