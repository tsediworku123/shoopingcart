import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login(email);
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[500px] animate-fade-in">
      <div className="w-full max-w-sm bg-white border border-gray-300 rounded p-8 shadow-sm">
        <div className="text-center mb-6">
          <span className="text-3xl font-bold tracking-tighter">zamazone</span>
        </div>
        
        <h1 className="text-2xl font-normal mb-4">Sign in</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Email or mobile phone number</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded p-2 focus:ring-2 ring-orange-400 outline-none" 
            />
          </div>
          
          <div>
            <div className="flex justify-between">
              <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
              <a href="#" className="text-sm text-blue-600 hover:underline hover:text-orange-600">Forgot your password?</a>
            </div>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded p-2 focus:ring-2 ring-orange-400 outline-none" 
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded-lg py-2 shadow-sm text-sm"
          >
            Sign in
          </button>
        </form>

        <div className="mt-8 text-center text-xs text-gray-600">
           <div className="relative border-t border-gray-300 my-4">
             <span className="absolute top-[-10px] left-1/2 -translate-x-1/2 bg-white px-2 text-gray-500">New to ZamaZone?</span>
           </div>
           <Link 
             to="/signup"
             className="block w-full bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded shadow-sm py-2 mt-4 text-black font-medium"
           >
             Create your ZamaZone account
           </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;