import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Trash2, ArrowRight } from 'lucide-react';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, total, itemCount } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="bg-white p-8 rounded shadow-sm flex flex-col items-center justify-center min-h-[400px] animate-fade-in">
        <img 
          src="https://m.media-amazon.com/images/G/01/cart/empty/kettle-desaturated._CB445243794_.svg" 
          alt="Empty Cart" 
          className="w-64 mb-6 opacity-80"
        />
        <h2 className="text-2xl font-bold mb-2">Your ZamaZone Cart is empty</h2>
        <Link to="/" className="text-blue-600 hover:underline hover:text-orange-500">Shop today's deals</Link>
        <div className="mt-6 space-x-2">
           <Link to="/" className="bg-[#ffd814] border border-[#fcd200] rounded-md px-4 py-2 shadow-sm text-sm">
             Start Shopping
           </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6 animate-fade-in">
      {/* Cart Items */}
      <div className="flex-grow bg-white p-6 rounded shadow-sm">
        <h1 className="text-3xl font-medium border-b pb-4 mb-4 flex justify-between items-end">
          Shopping Cart
          <span className="text-sm font-normal text-gray-500">Price</span>
        </h1>
        
        <div className="space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row gap-4 border-b pb-6 last:border-0">
              <Link to={`/product/${item.id}`} className="flex-shrink-0">
                <img src={item.image} alt={item.title} className="w-32 h-32 object-contain" />
              </Link>
              
              <div className="flex-grow">
                <Link to={`/product/${item.id}`} className="text-lg font-medium hover:text-orange-700 hover:underline">
                  {item.title}
                </Link>
                <div className="text-xs text-green-700 mt-1">In Stock</div>
                {item.isPrime && (
                  <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                    <span className="font-bold text-blue-500">prime</span> FREE Delivery
                  </div>
                )}
                
                <div className="mt-4 flex items-center gap-4">
                  <div className="flex items-center border rounded shadow-sm bg-gray-50">
                    <span className="px-2 text-xs text-gray-600">Qty:</span>
                    <select 
                      value={item.quantity} 
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                      className="bg-transparent p-1 outline-none text-sm cursor-pointer"
                    >
                      {[...Array(10)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>{i + 1}</option>
                      ))}
                    </select>
                  </div>
                  
                  <span className="text-gray-300">|</span>
                  
                  <button 
                    onClick={() => removeFromCart(item.id)} 
                    className="text-sm text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>

              <div className="text-right font-bold text-lg">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-right mt-4 text-xl">
          Subtotal ({itemCount} items): <span className="font-bold">${total.toFixed(2)}</span>
        </div>
      </div>

      {/* Checkout Sidebar */}
      <div className="lg:w-80 flex-shrink-0">
        <div className="bg-white p-6 rounded shadow-sm sticky top-28">
          <div className="flex items-center gap-2 text-green-700 text-sm mb-4">
            <CheckCircle2 size={18} fill="currentColor" className="text-white bg-green-700 rounded-full" />
            <span className="font-medium">Your order qualifies for FREE Shipping.</span>
          </div>
          
          <div className="text-lg mb-4">
             Subtotal ({itemCount} items): <span className="font-bold">${total.toFixed(2)}</span>
          </div>
          
          <div className="flex items-center gap-2 mb-4">
             <input type="checkbox" id="gift" className="rounded text-orange-600 focus:ring-orange-500" />
             <label htmlFor="gift" className="text-sm">This order contains a gift</label>
          </div>

          <button 
            onClick={() => navigate('/checkout')}
            className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded-lg py-2 shadow-sm text-sm font-medium mb-4 flex justify-center items-center gap-2"
          >
            Proceed to checkout <ArrowRight size={16}/>
          </button>
        </div>
        
        <div className="bg-white p-6 rounded shadow-sm mt-4">
            <h3 className="font-bold text-sm mb-2">Recommended for you</h3>
            <div className="text-xs text-gray-500">Based on items in your cart</div>
             <div className="flex gap-2 mt-3 items-start">
                 <div className="w-16 h-16 bg-gray-100 flex-shrink-0"></div>
                 <div>
                     <div className="text-xs font-medium text-blue-600 line-clamp-2">Premium Care Protection Plan 2 Year</div>
                     <div className="text-red-700 font-bold text-xs mt-1">$24.99</div>
                     <button className="text-xs border border-gray-300 rounded px-2 py-0.5 mt-1 hover:bg-gray-50">Add to Cart</button>
                 </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;