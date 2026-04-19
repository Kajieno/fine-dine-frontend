import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { CartProvider } from './contexts/CartContext.jsx';
import { ProtectedRoute } from './routes/ProtectedRoute.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';

import HomePage from './pages/HomePage.jsx';
import PublicMenuPage from './pages/PublicMenuPage.jsx';
import CartPage from './pages/CartPage.jsx';

import AdminLoginPage from './pages/AdminLoginPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import AdminMenusPage from './pages/AdminMenusPage.jsx';

import CaptainLoginPage from './pages/CaptainLoginPage.jsx';
import CaptainOrdersPage from './pages/CaptainOrdersPage.jsx';

import './App.css';

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/menu/:brand/:location/:table" element={<PublicMenuPage />} />
              <Route path="/cart" element={<CartPage />} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRole="admin" loginPath="/admin/login">
                    <AdminDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/menus"
                element={
                  <ProtectedRoute allowedRole="admin" loginPath="/admin/login">
                    <AdminMenusPage />
                  </ProtectedRoute>
                }
              />

              {/* Captain Routes */}
              <Route path="/captain/login" element={<CaptainLoginPage />} />
              <Route
                path="/captain/orders"
                element={
                  <ProtectedRoute allowedRole="captain" loginPath="/captain/login">
                    <CaptainOrdersPage />
                  </ProtectedRoute>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
