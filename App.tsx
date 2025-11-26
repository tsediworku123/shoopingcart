import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import { OrderProvider } from './context/OrderContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import AiAssistant from './components/AiAssistant';

const App: React.FC = () => {
  return (
    <ToastProvider>
      <AuthProvider>
        <OrderProvider>
          <CartProvider>
            <HashRouter>
              <div className="min-h-screen flex flex-col text-gray-800 bg-[#f3f4f6]">
                <Navbar />
                <div className="flex-grow pt-28 pb-10 px-4 max-w-7xl mx-auto w-full">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />
                    <Route path="/product/:id" element={<ProductPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/orders" element={<OrdersPage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </div>
                
                {/* AI Assistant Floating Button */}
                <AiAssistant />
                
                <Footer />
              </div>
            </HashRouter>
          </CartProvider>
        </OrderProvider>
      </AuthProvider>
    </ToastProvider>
  );
};

export default App;