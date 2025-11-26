import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { Lock, CreditCard, CheckCircle } from 'lucide-react';
import { Address } from '../types';

const CheckoutPage: React.FC = () => {
  const { cart, total, itemCount, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { showToast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState<Address>({
    fullName: user ? user.name : '',
    street: '',
    city: 'Addis Ababa',
    state: 'Addis Ababa',
    zipCode: '',
    country: 'Ethiopia'
  });

  const [isProcessing, setIsProcessing] = useState(false);

  // Redirect if cart is empty or user is not logged in
  useEffect(() => {
    if (!user) {
      showToast('Please sign in to complete your purchase', 'info');
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
      return;
    }
    if (cart.length === 0) navigate('/cart');
  }, [cart, navigate, user, showToast]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate Payment Processing
    setTimeout(() => {
        addOrder(cart, total, address);
        clearCart();
        showToast('Order placed successfully!', 'success');
        setIsProcessing(false);
        navigate('/orders');
    }, 2000);
  };

  if (!user) return null; // Prevents flashing before redirect

  return (
    <div className="animate-fade-in max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6 border-b pb-4">
        <h1 className="text-3xl font-medium">Checkout</h1>
        <div className="text-gray-500 flex items-center gap-1">
            <Lock size={16} /> Secure Checkout
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Form Section */}
        <div className="flex-grow">
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
                
                {/* Shipping Address */}
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">1. Shipping Address</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                            <input required name="fullName" value={address.fullName} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 ring-orange-400 outline-none" placeholder="John Doe" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-1">Street Address</label>
                            <input required name="street" value={address.street} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 ring-orange-400 outline-none" placeholder="123 Bole Road" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">City</label>
                            <input required name="city" value={address.city} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 ring-orange-400 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">State / Region</label>
                            <input required name="state" value={address.state} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 ring-orange-400 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Zip Code (Optional)</label>
                            <input name="zipCode" value={address.zipCode} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 ring-orange-400 outline-none" />
                        </div>
                         <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Country</label>
                            <input required name="country" value={address.country} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 ring-orange-400 outline-none" />
                        </div>
                    </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
                     <h2 className="text-xl font-bold mb-4 flex items-center gap-2">2. Payment Method</h2>
                     <div className="border rounded p-4 flex items-center gap-4 bg-orange-50 border-orange-200">
                        <input type="radio" checked readOnly className="w-4 h-4 text-orange-600" />
                        <div className="flex items-center gap-2">
                            <CreditCard size={20} />
                            <span className="font-bold">Credit or Debit Card</span>
                        </div>
                        <div className="flex gap-2 ml-auto">
                            {/* Icons representing cards */}
                            <div className="w-8 h-5 bg-blue-800 rounded"></div>
                            <div className="w-8 h-5 bg-red-600 rounded"></div>
                            <div className="w-8 h-5 bg-yellow-500 rounded"></div>
                        </div>
                     </div>
                     
                     <div className="mt-4 grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                             <label className="block text-sm font-bold text-gray-700 mb-1">Card Number</label>
                             <input required type="text" maxLength={19} placeholder="0000 0000 0000 0000" className="w-full border border-gray-300 rounded p-2 outline-none" />
                        </div>
                        <div>
                             <label className="block text-sm font-bold text-gray-700 mb-1">Expiration</label>
                             <input required type="text" placeholder="MM/YY" className="w-full border border-gray-300 rounded p-2 outline-none" />
                        </div>
                        <div>
                             <label className="block text-sm font-bold text-gray-700 mb-1">CVV</label>
                             <input required type="text" maxLength={3} placeholder="123" className="w-full border border-gray-300 rounded p-2 outline-none" />
                        </div>
                     </div>
                </div>
            </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="md:w-80 flex-shrink-0">
             <div className="bg-white p-6 rounded shadow-sm border border-gray-200 sticky top-28">
                <button 
                    type="submit" 
                    form="checkout-form"
                    disabled={isProcessing}
                    className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded-lg py-3 shadow-sm text-sm font-medium mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isProcessing ? 'Processing Order...' : 'Place your order'}
                </button>
                <div className="text-xs text-center text-gray-600 mb-4 px-2">
                    By placing your order, you agree to ZamaZone's <span className="text-blue-600 cursor-pointer">privacy notice</span> and <span className="text-blue-600 cursor-pointer">conditions of use</span>.
                </div>
                
                <div className="border-t pt-4 space-y-2 text-sm text-gray-700">
                    <h3 className="font-bold text-lg mb-2">Order Summary</h3>
                    <div className="flex justify-between">
                        <span>Items ({itemCount}):</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Shipping & handling:</span>
                        <span className="text-red-700 font-medium">$0.00</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Total before tax:</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Estimated tax:</span>
                        <span>${(total * 0.15).toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between text-xl font-bold text-red-800">
                        <span>Order Total:</span>
                        <span>${(total * 1.15).toFixed(2)}</span>
                    </div>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;