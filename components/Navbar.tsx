import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, MapPin, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
        navigate(`/?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
        navigate('/');
    }
  };

  const handleCategoryClick = (category: string) => {
    navigate(`/?category=${encodeURIComponent(category)}`);
  };

  const handleFilterClick = (filter: string) => {
    navigate(`/?filter=${encodeURIComponent(filter)}`);
  };

  const handleChangeLocation = () => {
    showToast('Location updated to current GPS', 'info');
  };

  const handleLogout = () => {
    logout();
    setShowAccountMenu(false);
    navigate('/');
  };

  const categories = ['Electronics', 'Clothing', 'Home & Kitchen', 'Books'];

  return (
    <nav className="bg-[#131921] text-white fixed top-0 w-full z-50 shadow-md">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-2 gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1 hover:border border-white p-1 rounded" onClick={() => setSearchTerm('')}>
          <span className="text-2xl font-bold tracking-tighter text-white">zamazone</span>
          <span className="text-orange-400 text-xs mt-1 italic">prime</span>
        </Link>

        {/* Location (Hidden on small mobile) */}
        <div 
            onClick={handleChangeLocation}
            className="hidden md:flex flex-col text-xs hover:border border-white p-1 rounded cursor-pointer min-w-[80px]"
        >
          <span className="text-gray-300 ml-4">Deliver to</span>
          <div className="flex items-center font-bold">
            <MapPin size={14} className="mr-1 text-white" />
            <span>Ethiopia</span>
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-grow max-w-3xl flex h-10 rounded overflow-hidden focus-within:ring-2 ring-orange-400 hidden sm:flex">
          <div className="bg-gray-200 text-gray-700 px-3 flex items-center text-xs border-r border-gray-300 cursor-pointer hover:bg-gray-300 transition whitespace-nowrap">
            All
          </div>
          <input
            type="text"
            className="flex-grow px-3 text-black outline-none w-full"
            placeholder="Search ZamaZone"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="bg-[#febd69] hover:bg-[#f3a847] px-4 text-slate-900 flex-shrink-0">
            <Search size={20} />
          </button>
        </form>

        {/* Mobile Search Icon (only visible when search bar is hidden) */}
        <div className="sm:hidden text-white cursor-pointer" onClick={() => navigate('/')}>
           <Search size={24} />
        </div>

        {/* Account & Orders */}
        <div 
            className="relative flex flex-col justify-center text-xs hover:border border-white p-1 rounded cursor-pointer"
            onMouseEnter={() => setShowAccountMenu(true)}
            onMouseLeave={() => setShowAccountMenu(false)}
            onClick={() => setShowAccountMenu(!showAccountMenu)}
        >
          <span className="text-gray-300">Hello, {user ? user.name : 'Sign in'}</span>
          <span className="font-bold flex items-center gap-1">Account & Lists</span>
          
          {/* Dropdown Menu */}
          {showAccountMenu && (
            <div className="absolute top-full right-0 w-48 bg-white text-gray-800 shadow-lg rounded-sm border border-gray-200 z-50 animate-fade-in">
              <div className="p-3 text-center border-b border-gray-100">
                 {!user ? (
                   <Link to="/login" className="block bg-[#ffd814] hover:bg-[#f7ca00] text-sm py-1 rounded-md mb-1 font-medium text-black">Sign in</Link>
                 ) : (
                    <div className="font-bold text-sm mb-1 text-black">{user.name}</div>
                 )}
                 {!user && <div className="text-[10px]">New customer? <Link to="/signup" className="text-blue-600 hover:underline">Start here.</Link></div>}
              </div>
              <div className="py-1">
                 <Link to="/orders" className="block px-4 py-2 text-sm hover:bg-gray-100">Your Orders</Link>
                 <Link to="/cart" className="block px-4 py-2 text-sm hover:bg-gray-100">Your Cart</Link>
                 {user && (
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2 text-red-600">
                        <LogOut size={14}/> Sign Out
                    </button>
                 )}
              </div>
            </div>
          )}
        </div>

        <Link to="/orders" className="hidden sm:flex flex-col text-xs hover:border border-white p-1 rounded cursor-pointer">
          <span className="text-gray-300">Returns</span>
          <span className="font-bold">& Orders</span>
        </Link>

        {/* Cart */}
        <Link to="/cart" className="flex items-end hover:border border-white p-1 rounded relative">
          <div className="relative">
             <ShoppingCart size={30} />
             <span className="font-bold text-orange-400 absolute left-1/2 -translate-x-1/2 -top-1">
               {itemCount}
             </span>
          </div>
          <span className="font-bold text-sm hidden sm:inline mb-1">Cart</span>
        </Link>
      </div>

      {/* Sub Navigation */}
      <div className="bg-[#232f3e] text-white text-sm px-4 py-2 flex items-center gap-3 overflow-x-auto whitespace-nowrap scrollbar-hide border-t border-gray-700">
        <Link to="/" className="flex items-center gap-1 font-bold hover:border border-white p-1 rounded">
          <Menu size={20} /> All
        </Link>
        
        {/* Buttons for Filters - High Contrast */}
        <button 
          className="cursor-pointer font-bold bg-[#febd69] hover:bg-[#f3a847] text-gray-900 px-4 py-1 rounded-sm transition-colors text-xs sm:text-sm border border-transparent hover:border-white"
          onClick={() => handleFilterClick('popular')}
        >
          Best Sellers
        </button>
        <button 
          className="cursor-pointer font-bold bg-[#febd69] hover:bg-[#f3a847] text-gray-900 px-4 py-1 rounded-sm transition-colors text-xs sm:text-sm border border-transparent hover:border-white"
          onClick={() => handleFilterClick('new')}
        >
          New Releases
        </button>

        {categories.map((cat) => (
          <span 
            key={cat} 
            className="cursor-pointer hover:border border-white p-1 rounded px-2"
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </span>
        ))}
        
        <span className="cursor-pointer hover:border border-white p-1 rounded px-2 text-gray-300" onClick={() => handleCategoryClick('Clothing')}>Ethiopian Products</span>
      </div>
    </nav>
  );
};

export default Navbar;