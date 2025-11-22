import React, { useState, useEffect } from 'react';
import { BorosLogo } from './BorosLogo';

interface NavigationProps {
  onLoginClick: () => void;
  onCartClick: () => void;
  cartCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({ onLoginClick, onCartClick, cartCount }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-boros-dark/90 backdrop-blur-md py-3 shadow-lg border-b border-white/10' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <BorosLogo className="w-10 h-10" />
        </div>

        <div className="hidden md:flex gap-8 font-sans text-xs font-bold tracking-[0.15em]">
          <a href="#radio-section" className="text-gray-400 hover:text-boros-orange transition-colors uppercase">Rádio</a>
          <a href="#vision-section" className="text-gray-400 hover:text-boros-teal transition-colors uppercase">Vision Labs</a>
          <a href="#store" className="text-gray-400 hover:text-white transition-colors uppercase">Loja</a>
        </div>

        <div className="flex items-center gap-4">
            {/* Cart Button */}
            <button 
                onClick={onCartClick}
                className="relative p-2 text-white hover:text-boros-teal transition-colors group"
            >
                <i className="fas fa-shopping-bag text-lg"></i>
                {cartCount > 0 && (
                    <span className="absolute top-0 right-0 w-4 h-4 bg-boros-orange text-black text-[9px] font-bold flex items-center justify-center rounded-full animate-bounce">
                        {cartCount}
                    </span>
                )}
            </button>

            {/* Login Button */}
            <button 
              onClick={onLoginClick}
              className="group relative px-6 py-2 overflow-hidden rounded-sm bg-transparent border border-white/20 text-white text-xs font-bold uppercase tracking-widest hover:border-boros-teal/50 transition-all hidden sm:block"
            >
              <span className="relative z-10 group-hover:text-black transition-colors">Login</span>
              <div className="absolute inset-0 h-full w-full bg-boros-teal scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></div>
            </button>
        </div>
      </div>
    </nav>
  );
};
