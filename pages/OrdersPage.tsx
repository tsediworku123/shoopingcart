import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { Search, CheckCircle2, Circle } from 'lucide-react';
import { OrderStatus, Product } from '../types';

const OrdersPage: React.FC = () => {
  const { orders, simulateDelivery } = useOrders();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusStep = (status: OrderStatus) => {
    switch (status) {
        case 'Ordered': return 0;
        case 'Preparing': return 1;
        case 'Shipped': return 2;
        case 'Out for Delivery': return 3;
        case 'Delivered': return 4;
        default: return 0;
    }
  };

  const handleTrackPackage = (orderId: string) => {
    setTrackingOrderId(trackingOrderId === orderId ? null : orderId);
    // Trigger the simulation if it's in the initial state
    const order = orders.find(o => o.id === orderId);
    if(order && order.status === 'Ordered') {
        simulateDelivery(orderId);
    }
  };

  const handleBuyAgain = (item: Product) => {
    addToCart(item);
    showToast(`Added ${item.title.substring(0, 20)}... to Cart`, 'success');
  };

  const handleViewInvoice = () => {
    showToast('Invoice downloaded successfully', 'info');
  };

  // Filter orders based on search query
  const filteredOrders = orders.filter(order => {
     const query = searchQuery.toLowerCase();
     return (
        order.id.toLowerCase().includes(query) ||
        order.items.some(item => item.title.toLowerCase().includes(query))
     );
  });

  return (
    <div className="animate-fade-in max-w-5xl mx-auto">
      <h1 className="text-3xl font-normal mb-6">Your Orders</h1>
      
      {/* Tabs */}
      <div className="flex border-b border-gray-300 mb-6 text-sm overflow-x-auto">
        <div className="px-4 py-3 border-b-2 border-orange-500 font-bold text-black cursor-pointer whitespace-nowrap">Orders</div>
        <div className="px-4 py-3 text-blue-600 hover:text-orange-600 cursor-pointer whitespace-nowrap" onClick={() => showToast('Feature available in Orders tab', 'info')}>Buy Again</div>
        <div className="px-4 py-3 text-blue-600 hover:text-orange-600 cursor-pointer whitespace-nowrap" onClick={() => showToast('No pending shipments', 'info')}>Not Yet Shipped</div>
        <div className="px-4 py-3 text-blue-600 hover:text-orange-600 cursor-pointer whitespace-nowrap" onClick={() => showToast('No cancelled orders', 'info')}>Cancelled Orders</div>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-grow max-w-lg">
            <input 
              type="text" 
              placeholder="Search all orders" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full border border-gray-400 rounded-md py-1.5 px-3 pl-10 shadow-inner focus:ring-1 ring-orange-500 outline-none" 
            />
            <Search size={18} className="absolute left-3 top-2 text-gray-500" />
        </div>
        <button className="bg-gray-800 text-white px-6 py-1.5 rounded-full text-sm font-bold hover:bg-gray-700 whitespace-nowrap shadow-sm">Search Orders</button>
      </div>

      <div className="space-y-6">
        {filteredOrders.length === 0 ? (
            <div className="border border-gray-300 rounded p-8 text-center bg-white shadow-sm">
                <p className="text-gray-600 mb-4">
                  {orders.length === 0 ? "You have not placed any orders yet." : "No orders found matching your search."}
                </p>
                <Link to="/" className="bg-[#ffd814] border border-[#fcd200] py-2 px-6 rounded text-sm hover:bg-[#f7ca00]">Start Shopping</Link>
            </div>
        ) : (
            filteredOrders.map(order => (
                <div key={order.id} className="border border-gray-300 rounded-lg overflow-hidden bg-white shadow-sm">
                    {/* Order Header */}
                    <div className="bg-gray-100 p-4 flex flex-col md:flex-row justify-between text-sm text-gray-600 gap-4">
                        <div className="flex gap-8">
                            <div>
                                <div className="uppercase text-xs font-bold mb-1">Order Placed</div>
                                <div>{new Date(order.date).toLocaleDateString()}</div>
                            </div>
                            <div>
                                <div className="uppercase text-xs font-bold mb-1">Total</div>
                                <div>${(order.total * 1.08).toFixed(2)}</div>
                            </div>
                            <div>
                                <div className="uppercase text-xs font-bold mb-1">Ship To</div>
                                <div className="text-blue-600 hover:underline cursor-pointer relative group">
                                    {order.shippingAddress.fullName}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <div className="text-xs uppercase font-bold mb-1">Order # {order.id}</div>
                            <div className="flex gap-2 text-blue-600">
                                <Link to={`/orders`} className="hover:underline cursor-pointer">View Order Details</Link>
                                <span>|</span>
                                <span onClick={handleViewInvoice} className="hover:underline cursor-pointer">Invoice</span>
                            </div>
                        </div>
                    </div>

                    {/* Order Body */}
                    <div className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="font-bold text-lg flex items-center gap-2">
                                {order.status === 'Delivered' ? 'Delivered' : `Arriving ${order.estimatedDelivery}`}
                            </h3>
                            <button 
                                onClick={() => handleTrackPackage(order.id)}
                                className="bg-[#ffd814] border border-[#fcd200] px-4 py-1.5 rounded-lg shadow-sm text-sm hover:bg-[#f7ca00]"
                            >
                                {trackingOrderId === order.id ? 'Hide Tracking' : 'Track Package'}
                            </button>
                        </div>

                        {/* Tracking Timeline Visualization */}
                        {trackingOrderId === order.id && (
                            <div className="mb-8 bg-gray-50 p-6 rounded-lg border border-gray-200 animate-fade-in">
                                <h4 className="font-bold mb-4 text-gray-800">Tracking Details</h4>
                                <div className="relative flex justify-between items-center max-w-3xl mx-auto">
                                    {/* Progress Bar Background */}
                                    <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-300 -z-0"></div>
                                    {/* Active Progress Bar */}
                                    <div 
                                        className="absolute top-1/2 left-0 h-1 bg-green-600 -z-0 transition-all duration-500"
                                        style={{ width: `${getStatusStep(order.status) * 25}%` }}
                                    ></div>

                                    {/* Steps */}
                                    {['Ordered', 'Preparing', 'Shipped', 'Out for Delivery', 'Delivered'].map((step, idx) => {
                                        const isCompleted = getStatusStep(order.status) >= idx;
                                        return (
                                            <div key={step} className="flex flex-col items-center bg-gray-50 z-10 px-2">
                                                {isCompleted ? (
                                                    <CheckCircle2 className="text-green-600 bg-white rounded-full" size={24} />
                                                ) : (
                                                    <Circle className="text-gray-400 bg-white rounded-full" size={24} />
                                                )}
                                                <span className={`text-xs mt-2 font-medium ${isCompleted ? 'text-green-700' : 'text-gray-500'}`}>
                                                    {step}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="mt-6 text-sm text-gray-600 text-center">
                                    {order.status === 'Ordered' && "We have received your order."}
                                    {order.status === 'Preparing' && "Your package is being picked and packed at our fulfillment center."}
                                    {order.status === 'Shipped' && "Your package has left the facility and is on its way."}
                                    {order.status === 'Out for Delivery' && "Your package is out for delivery in your area."}
                                    {order.status === 'Delivered' && "Package was left near the front door or porch."}
                                </div>
                            </div>
                        )}
                        
                        <div className="space-y-6">
                            {order.items.map(item => (
                                <div key={item.id} className="flex gap-4">
                                    <div className="w-24 h-24 flex-shrink-0 bg-gray-50 flex items-center justify-center p-2 border border-gray-200 rounded">
                                        <img src={item.image} alt={item.title} className="max-w-full max-h-full object-contain" />
                                    </div>
                                    <div className="flex-grow">
                                        <Link to={`/product/${item.id}`} className="font-bold text-blue-600 hover:underline line-clamp-2 mb-1">
                                            {item.title}
                                        </Link>
                                        <div className="text-xs text-gray-500 mb-2">Sold by: {item.seller}</div>
                                        <div className="flex gap-2">
                                            <button 
                                                onClick={() => handleBuyAgain(item)}
                                                className="bg-[#ffd814] border border-[#fcd200] px-3 py-1 rounded-md text-xs hover:bg-[#f7ca00] shadow-sm"
                                            >
                                                Buy it again
                                            </button>
                                            <Link 
                                                to={`/product/${item.id}`}
                                                className="border border-gray-300 px-3 py-1 rounded-md text-xs hover:bg-gray-100 shadow-sm"
                                            >
                                                View your item
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))
        )}
      </div>
    </div>
  );
};

export default OrdersPage;