import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { StoreProvider } from './context/StoreContext';
import { CartProvider } from './context/CartContext';

import StorefrontLayout from './components/layout/StorefrontLayout';
import AdminLayout from './components/layout/AdminLayout';

import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import OrdersPage from './pages/OrdersPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboard from './pages/AdminDashboard';
import InventoryPage from './pages/InventoryPage';
import AdminOrdersPage from './pages/AdminOrdersPage';
import AdminLoginPage from './pages/AdminLoginPage';
import ProducerLoginPage from './pages/ProducerLoginPage';
import ProducerDashboard from './pages/ProducerDashboard';
import RoleRoute from './components/auth/RoleRoute';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <StoreProvider>
          <CartProvider>
            <Toaster
              position="bottom-right"
              toastOptions={{
                duration: 2800,
                style: {
                  borderRadius: '9999px',
                  background: '#1D1D1F',
                  color: '#FFFFFF',
                  fontSize: '13px',
                  padding: '10px 16px',
                },
              }}
            />
            <Routes>
              {/* Storefront Routes */}
              <Route element={<StorefrontLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:id" element={<ProductDetailsPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/orders/confirmation/:id" element={<OrderConfirmationPage />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/orders/:id" element={<OrdersPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              {/* Separate Admin & Producer Logins */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/producer/login" element={<ProducerLoginPage />} />

              {/* Protected Producer Portal */}
              <Route
                path="/producer"
                element={
                  <RoleRoute allowedRole="producer" redirectTo="/producer/login">
                    <ProducerDashboard />
                  </RoleRoute>
                }
              />

              {/* Protected Admin Console Routes */}
              <Route
                path="/admin"
                element={
                  <RoleRoute allowedRole="admin" redirectTo="/admin/login">
                    <AdminLayout />
                  </RoleRoute>
                }
              >
                <Route index element={<AdminDashboard />} />
                <Route path="inventory" element={<InventoryPage />} />
                <Route path="orders" element={<AdminOrdersPage />} />
              </Route>
            </Routes>
          </CartProvider>
        </StoreProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
