import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, Check } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [imgSrc, setImgSrc] = useState(product.image);

  // Reset image source when product changes (useful for filtered views)
  useEffect(() => {
    setImgSrc(product.image);
  }, [product.image]);

  const handleAddToCart = () => {
    addToCart(product);
    showToast(`Added ${product.title.substring(0, 20)}... to Cart`, 'success');
  };

  const handleImgError = () => {
    // 1. First fallback: Reliable placeholder service
    if (imgSrc !== "https://placehold.co/400x400?text=Product") {
        setImgSrc("https://placehold.co/400x400?text=Product");
    } 
  };

  return (
    <div className="bg-white p-4 border border-gray-200 rounded-sm flex flex-col h-full hover:shadow-lg transition-shadow duration-200">
      <Link to={`/product/${product.id}`} className="flex-shrink-0 flex justify-center items-center h-52 bg-white mb-4 p-2 relative overflow-hidden group">
        <img 
          src={imgSrc} 
          alt={product.title} 
          onError={handleImgError}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" 
        />
      </Link>
      
      <div className="flex-grow flex flex-col">
        <Link to={`/product/${product.id}`} className="hover:text-orange-600 text-sm font-medium line-clamp-2 mb-1">
          {product.title}
        </Link>
        
        <div className="flex items-center mb-1">
          <div className="flex text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                fill={i < Math.round(product.rating.rate) ? "currentColor" : "none"} 
                className={i < Math.round(product.rating.rate) ? "text-yellow-500" : "text-gray-300"}
              />
            ))}
          </div>
          <span className="text-xs text-blue-600 ml-1 hover:underline cursor-pointer">{product.rating.count}</span>
        </div>

        <div className="mb-2">
          <span className="text-xs align-top">$</span>
          <span className="text-2xl font-medium">{Math.floor(product.price)}</span>
          <span className="text-xs align-top">{Math.round((product.price % 1) * 100).toString().padEnd(2, '0')}</span>
        </div>

        {product.isPrime && (
          <div className="flex items-center gap-1 text-xs text-gray-600 mb-2">
            <Check size={12} className="text-orange-500 font-bold" strokeWidth={4} />
            <span className="font-bold text-blue-500">prime</span>
            <span>Two-Day</span>
          </div>
        )}

        <div className="mt-auto">
          <button 
            onClick={handleAddToCart}
            className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] hover:border-[#f2c200] rounded-full py-1.5 text-sm shadow-sm transition-colors active:shadow-inner"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;