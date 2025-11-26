import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const SignupPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const { signup } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      showToast("Passwords don't match", "error");
      return;
    }
    signup(name, email);
    navigate('/');
  };

  return (
    <div className="flex justify-center items-center min-h-[500px] animate-fade-in">
      <div className="w-full max-w-sm bg-white border border-gray-300 rounded p-8 shadow-sm">
        <div className="text-center mb-6">
          <span className="text-3xl font-bold tracking-tighter">zamazone</span>
        </div>
        
        <h1 className="text-2xl font-normal mb-4">Create account</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Your name</label>
            <input 
              type="text" 
              required 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="First and last name"
              className="w-full border border-gray-300 rounded p-2 focus:ring-2 ring-orange-400 outline-none" 
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded p-2 focus:ring-2 ring-orange-400 outline-none" 
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              required 
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded p-2 focus:ring-2 ring-orange-400 outline-none" 
            />
            <div className="text-xs text-gray-500 mt-1">Passwords must be at least 6 characters.</div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Re-enter password</label>
            <input 
              type="password" 
              required 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-gray-300 rounded p-2 focus:ring-2 ring-orange-400 outline-none" 
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded-lg py-2 shadow-sm text-sm mt-2"
          >
            Create your ZamaZone account
          </button>
        </form>

        <div className="mt-8 text-sm text-gray-600">
           Already have an account? <Link to="/login" className="text-blue-600 hover:underline hover:text-orange-600">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;