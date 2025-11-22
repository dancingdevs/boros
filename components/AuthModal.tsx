import React, { useState } from 'react';
import { BorosLogo } from './BorosLogo';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // close or show success
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-[#0a0a12] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] rounded-lg overflow-hidden animate-float">
        
        {/* Decorative Border Glow - Changes color based on mode */}
        <div className={`absolute top-0 left-0 w-full h-1 transition-colors duration-500 ${isLogin ? 'bg-boros-orange' : 'bg-boros-teal'}`}></div>

        <div className="p-8">
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <BorosLogo className="w-16 h-16 mb-4" />
            <h2 className="text-2xl font-display font-bold text-white tracking-widest">
              {isLogin ? 'SYSTEM ACCESS' : 'NEW IDENTITY'}
            </h2>
            <p className="text-xs text-gray-500 uppercase tracking-[0.2em] mt-1">
              {isLogin ? 'Boros Network ID' : 'Join the Cycle'}
            </p>
          </div>

          {/* Tabs */}
          <div className="flex mb-8 bg-white/5 p-1 rounded">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded transition-all ${
                isLogin ? 'bg-boros-orange text-black shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded transition-all ${
                !isLogin ? 'bg-boros-teal text-black shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              Register
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-boros-teal uppercase">Username</label>
                <div className="relative">
                  <i className="fas fa-user absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs"></i>
                  <input 
                    type="text" 
                    placeholder="Create your tag"
                    className="w-full bg-black/50 border border-white/10 rounded focus:border-boros-teal focus:ring-1 focus:ring-boros-teal text-white text-sm py-3 pl-10 outline-none transition-all font-mono placeholder-gray-700"
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className={`text-[10px] font-bold uppercase ${isLogin ? 'text-boros-orange' : 'text-boros-teal'}`}>Email</label>
              <div className="relative">
                <i className="fas fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs"></i>
                <input 
                  type="email" 
                  placeholder="user@boros.net"
                  className={`w-full bg-black/50 border border-white/10 rounded text-white text-sm py-3 pl-10 outline-none transition-all font-mono placeholder-gray-700 ${
                    isLogin ? 'focus:border-boros-orange focus:ring-boros-orange' : 'focus:border-boros-teal focus:ring-boros-teal'
                  } focus:ring-1`}
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className={`text-[10px] font-bold uppercase ${isLogin ? 'text-boros-orange' : 'text-boros-teal'}`}>Password</label>
              <div className="relative">
                <i className="fas fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs"></i>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className={`w-full bg-black/50 border border-white/10 rounded text-white text-sm py-3 pl-10 outline-none transition-all font-mono placeholder-gray-700 ${
                    isLogin ? 'focus:border-boros-orange focus:ring-boros-orange' : 'focus:border-boros-teal focus:ring-boros-teal'
                  } focus:ring-1`}
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 mt-6 font-bold uppercase tracking-widest text-xs rounded transition-all relative overflow-hidden group ${
                isLogin 
                  ? 'bg-white text-black hover:bg-boros-orange' 
                  : 'bg-white text-black hover:bg-boros-teal'
              }`}
            >
              <span className="relative z-10">
                {isLoading ? 'Processing...' : (isLogin ? 'Authenticate' : 'Initialize ID')}
              </span>
            </button>
          </form>

          {/* Social Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#0a0a12] px-2 text-gray-500 uppercase">Or connect via</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-4">
            <button className="w-10 h-10 rounded bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 flex items-center justify-center transition-all text-white">
              <i className="fab fa-google"></i>
            </button>
            <button className="w-10 h-10 rounded bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 flex items-center justify-center transition-all text-white">
              <i className="fab fa-spotify"></i>
            </button>
            <button className="w-10 h-10 rounded bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 flex items-center justify-center transition-all text-white">
              <i className="fab fa-apple"></i>
            </button>
          </div>

        </div>
        
        {/* Close Button */}
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
            <i className="fas fa-times text-lg"></i>
        </button>
      </div>
    </div>
  );
};