import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, MapPin, ShieldCheck, Truck, Lock, AlertCircle } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    const found = MOCK_PRODUCTS.find((p) => p.id === Number(id));
    if (found) {
      setProduct(found);
      window.scrollTo(0, 0);
    } else {
      navigate('/');
    }
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (product) {
        addToCart(product);
        showToast('Added to Cart', 'success');
    }
  };

  const handleBuyNow = () => {
    if (product) {
        addToCart(product);
        navigate('/checkout');
    }
  };

  // Simple recommendation algorithm: Same category, excluding current item
  const recommendedProducts = useMemo(() => {
    if (!product) return [];
    return MOCK_PRODUCTS
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);
  }, [product]);

  if (!product) return <div className="p-10 text-center">Loading...</div>;

  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + (product.isPrime ? 2 : 5));

  return (
    <div className="animate-fade-in pb-10">
      <div className="bg-white p-4 md:p-8 rounded-sm shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Image */}
          <div className="md:col-span-5 flex justify-center items-start sticky top-24">
            <div className="w-full max-h-[500px] flex justify-center bg-white">
                <img 
                src={product.image} 
                alt={product.title} 
                className="max-w-full h-auto max-h-[500px] object-contain" 
                />
            </div>
          </div>

          {/* Details */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h1 className="text-2xl md:text-3xl font-medium text-gray-900">{product.title}</h1>
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < Math.round(product.rating.rate) ? "currentColor" : "none"} 
                  />
                ))}
              </div>
              <span className="text-blue-600 hover:underline cursor-pointer">{product.rating.count} ratings</span>
            </div>
            
            <div className="border-t border-b border-gray-200 py-4 my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-gray-500 text-sm align-top">-10%</span>
                <span className="text-3xl font-medium">${product.price}</span>
              </div>
              <div className="text-sm text-gray-500">Typical price: <span className="line-through">${(product.price * 1.1).toFixed(2)}</span></div>
            </div>

            <div className="text-sm">
              <span className="font-bold">Category:</span> {product.category}
            </div>
            
            <div>
              <h3 className="font-bold mb-1">About this item</h3>
              <p className="text-gray-700 leading-relaxed text-sm">{product.description}</p>
            </div>
          </div>

          {/* Buy Box (The Flywheel Engine) */}
          <div className="md:col-span-3">
            <div className="border border-gray-300 rounded-lg p-4 shadow-sm bg-white">
              <div className="text-2xl font-medium mb-2">${product.price}</div>
              
              {product.isPrime ? (
                <div className="text-sm text-gray-600 mb-4">
                  <span className="text-blue-500 font-bold flex items-center gap-1">
                     <Truck size={16} /> FREE Delivery
                  </span>
                  <span className="font-bold">{deliveryDate.toLocaleDateString(undefined, {weekday: 'long', month: 'short', day: 'numeric'})}</span>
                  <div className="flex items-center gap-1 mt-1 text-xs">
                     <MapPin size={12} /> Deliver to New York 10001
                  </div>
                </div>
              ) : (
                <div className="text-sm text-gray-600 mb-4">
                    <span className="font-bold block">Free Delivery</span>
                    <span>{deliveryDate.toLocaleDateString(undefined, {weekday: 'long', month: 'short', day: 'numeric'})}</span>
                    <div className="text-xs text-orange-700 mt-1 flex items-center gap-1">
                        <AlertCircle size={12}/> Not eligible for Prime
                    </div>
                </div>
              )}

              <div className="text-lg text-green-700 font-medium mb-4">In Stock</div>

              <div className="space-y-3">
                <button 
                  onClick={handleAddToCart}
                  className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded-full py-2 shadow-sm text-sm"
                >
                  Add to Cart
                </button>
                <button 
                  onClick={handleBuyNow}
                  className="w-full bg-[#fa8900] hover:bg-[#e37b00] border border-[#ca6d00] rounded-full py-2 shadow-sm text-sm"
                >
                  Buy Now
                </button>
              </div>

              {/* Marketplace Logic */}
              <div className="mt-4 text-xs text-gray-600 space-y-2 border-t pt-2">
                <div className="flex gap-2">
                  <span className="w-20 text-gray-500">Ships from</span>
                  <span>{product.shipsFrom}</span>
                </div>
                <div className="flex gap-2">
                  <span className="w-20 text-gray-500">Sold by</span>
                  <span className="text-blue-600 hover:underline cursor-pointer">{product.seller}</span>
                </div>
                
                <div className="flex items-center gap-2 mt-4 text-blue-600 cursor-pointer hover:underline">
                  <Lock size={12} /> Secure transaction
                </div>
                {product.seller === 'ZamaZone' && (
                    <div className="flex items-center gap-2 text-blue-600 cursor-pointer hover:underline">
                    <ShieldCheck size={12} /> ZamaZone Support
                    </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      {recommendedProducts.length > 0 && (
          <div className="bg-white p-6 rounded-sm shadow-sm">
            <h2 className="text-xl font-bold mb-4">Frequently bought together</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {recommendedProducts.map(rec => (
                    <Link key={rec.id} to={`/product/${rec.id}`} className="block group">
                        <div className="bg-white h-40 flex items-center justify-center p-4 mb-2">
                            <img src={rec.image} alt={rec.title} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform" />
                        </div>
                        <div className="text-sm font-medium text-blue-600 line-clamp-2 group-hover:underline group-hover:text-orange-600">
                            {rec.title}
                        </div>
                        <div className="text-red-700 font-bold text-xs mt-1">
                            ${rec.price}
                        </div>
                    </Link>
                ))}
            </div>
          </div>
      )}
    </div>
  );
};

export default ProductPage;