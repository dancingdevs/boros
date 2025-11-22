import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { RadioPlayer } from './components/RadioPlayer';
import { VisionLabs } from './components/VisionLabs';
import { ScheduleOverlay } from './components/ScheduleOverlay';
import { BorosLogo } from './components/BorosLogo';
import { AuthModal } from './components/AuthModal';
import { ToastSystem, Toast } from './components/ToastSystem';
import { CartSidebar } from './components/CartSidebar';
import { Product } from './types';

// Mock Data for Store
const PRODUCTS: Product[] = [
  { id: 1, name: 'Hoodie Cyber-Void', price: 189.90, image: 'https://picsum.photos/400/500?random=1', category: 'merch' },
  { id: 2, name: 'T-Shirt Neon Glitch', price: 89.90, image: 'https://picsum.photos/400/500?random=2', category: 'merch' },
  { id: 3, name: 'Boné Boros Data', price: 59.90, image: 'https://picsum.photos/400/500?random=3', category: 'merch' },
  { id: 4, name: 'Jaqueta Techwear', price: 349.90, image: 'https://picsum.photos/400/500?random=4', category: 'limited' },
];

interface CartItem extends Product {
  cartId: string;
  size?: string;
  customImage?: string;
}

const App: React.FC = () => {
  const [heroActive, setHeroActive] = useState<'radio' | 'vision' | null>(null);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // --- Toast Management ---
  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const newToast = { id: Date.now(), message, type };
    setToasts(prev => [...prev, newToast]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // --- Cart Management ---
  const addToCart = (product: Product, customImage?: string) => {
    const newItem: CartItem = {
      ...product,
      cartId: `${product.id}-${Date.now()}`,
      customImage: customImage
    };
    setCartItems(prev => [...prev, newItem]);
    addToast(`${product.name} adicionado ao stash.`, 'success');
    setIsCartOpen(true);
  };

  const removeFromCart = (cartId: string) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const handleLoginSuccess = () => {
      setIsAuthOpen(false);
      addToast("Acesso Autorizado. Bem-vindo à rede.", "success");
  }

  return (
    <div className="min-h-screen bg-boros-dark text-white font-sans selection:bg-boros-teal selection:text-black pb-24">
      <Navigation 
        onLoginClick={() => setIsAuthOpen(true)} 
        onCartClick={() => setIsCartOpen(true)}
        cartCount={cartItems.length}
      />
      
      <ScheduleOverlay isOpen={isScheduleOpen} onClose={() => setIsScheduleOpen(false)} />
      <AuthModal isOpen={isAuthOpen} onClose={() => handleLoginSuccess()} />
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems} 
        onRemoveItem={removeFromCart} 
      />
      <ToastSystem toasts={toasts} removeToast={removeToast} />

      {/* SPLIT HERO SECTION - The Visual Divider of the Two Services */}
      <div className="relative h-[100dvh] flex flex-col md:flex-row pt-20 md:pt-0">
        
        {/* LEFT: RADIO BOROS */}
        <div 
          className={`relative flex-1 transition-all duration-700 ease-out overflow-hidden group cursor-pointer border-b md:border-b-0 md:border-r border-white/10
            ${heroActive === 'vision' ? 'md:flex-[0.6] opacity-40 grayscale' : 'md:flex-1 opacity-100'}
          `}
          onMouseEnter={() => setHeroActive('radio')}
          onMouseLeave={() => setHeroActive(null)}
          onClick={() => document.getElementById('radio-section')?.scrollIntoView({behavior: 'smooth'})}
        >
          {/* Background Layer */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?q=80&w=2066&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-boros-orange/20 mix-blend-multiply"></div>
          
          {/* Content Layer */}
          <div className="relative h-full flex flex-col justify-center items-center p-8 text-center z-10">
            <div className="w-24 h-24 rounded-full bg-boros-orange/10 flex items-center justify-center backdrop-blur-md mb-8 border border-boros-orange/30 group-hover:border-boros-orange group-hover:shadow-[0_0_40px_rgba(255,107,53,0.4)] transition-all duration-500">
              <i className="fas fa-broadcast-tower text-4xl text-boros-orange"></i>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-4 text-white drop-shadow-lg">
              Radio <span className="text-boros-orange">Boros</span>
            </h2>
            
            <div className="flex items-center gap-3 mb-8">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
              </span>
              <p className="text-gray-300 tracking-[0.3em] text-xs md:text-sm font-bold uppercase">
                Ao Vivo 24/7
              </p>
            </div>

            <span className="inline-block px-8 py-3 border border-white/20 bg-black/30 backdrop-blur-sm text-xs font-bold tracking-widest uppercase hover:bg-boros-orange hover:border-boros-orange hover:text-white transition-all duration-300">
              Sintonizar
            </span>
          </div>
        </div>

        {/* RIGHT: BOROS VISION */}
        <div 
          className={`relative flex-1 transition-all duration-700 ease-out overflow-hidden group cursor-pointer
             ${heroActive === 'radio' ? 'md:flex-[0.6] opacity-40 grayscale' : 'md:flex-1 opacity-100'}
          `}
          onMouseEnter={() => setHeroActive('vision')}
          onMouseLeave={() => setHeroActive(null)}
          onClick={() => document.getElementById('vision-section')?.scrollIntoView({behavior: 'smooth'})}
        >
          {/* Background Layer */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1a] via-[#0f0f1a]/80 to-boros-teal/20 mix-blend-multiply"></div>

          {/* Content Layer */}
          <div className="relative h-full flex flex-col justify-center items-center p-8 text-center z-10">
             <div className="w-24 h-24 rounded-full bg-boros-teal/10 flex items-center justify-center backdrop-blur-md mb-8 border border-boros-teal/30 group-hover:border-boros-teal group-hover:shadow-[0_0_40px_rgba(0,196,204,0.4)] transition-all duration-500">
              <i className="fas fa-eye text-4xl text-boros-teal"></i>
            </div>

            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-4 text-white drop-shadow-lg">
              Boros <span className="text-boros-teal">Vision</span>
            </h2>
            
            <div className="flex items-center gap-3 mb-8">
              <i className="fas fa-cube text-boros-teal text-xs"></i>
              <p className="text-gray-300 tracking-[0.3em] text-xs md:text-sm font-bold uppercase">
                Design Lab & Store
              </p>
            </div>

            <span className="inline-block px-8 py-3 border border-white/20 bg-black/30 backdrop-blur-sm text-xs font-bold tracking-widest uppercase hover:bg-boros-teal hover:border-boros-teal hover:text-black transition-all duration-300">
              Explorar Labs
            </span>
          </div>
        </div>
      </div>

      {/* ================= RADIO SECTION (Independent Product 1) ================= */}
      <section id="radio-section" className="py-32 bg-black relative overflow-hidden">
        {/* Decorative Elements specific to Radio */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
           <div className="absolute top-20 -left-20 w-[500px] h-[500px] bg-boros-orange/30 rounded-full blur-[120px]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
           <div className="flex flex-col lg:flex-row gap-16 items-center">
              
              <div className="w-full lg:w-1/2 space-y-8">
                 <div>
                    <h2 className="text-6xl font-display font-bold text-white mb-2">RADIO BOROS</h2>
                    <div className="h-1 w-24 bg-boros-orange"></div>
                 </div>
                 
                 <p className="text-xl text-gray-400 leading-relaxed font-light">
                    Uma frequência independente dedicada à cultura do submundo digital. Transmitindo <strong className="text-white">24 horas por dia</strong>, conectamos beats experimentais, techno industrial e synthwave em um fluxo contínuo de áudio de alta fidelidade.
                 </p>
                 
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                    <div className="p-6 bg-[#111] border border-white/5 rounded-sm hover:border-boros-orange/50 transition-colors group cursor-pointer" onClick={() => addToast("Playlist salva nos favoritos.", "success")}>
                       <i className="fas fa-music text-boros-orange mb-4 text-2xl group-hover:scale-110 transition-transform"></i>
                       <h4 className="font-bold text-white text-lg mb-2">Curadoria Sonora</h4>
                       <p className="text-sm text-gray-500">Sets exclusivos de artistas da cena underground global.</p>
                    </div>
                    <div className="p-6 bg-[#111] border border-white/5 rounded-sm hover:border-boros-orange/50 transition-colors group cursor-pointer" onClick={() => addToast("Conectando ao servidor de chat...", "info")}>
                       <i className="fas fa-users text-boros-orange mb-4 text-2xl group-hover:scale-110 transition-transform"></i>
                       <h4 className="font-bold text-white text-lg mb-2">Comunidade</h4>
                       <p className="text-sm text-gray-500">O ponto de encontro para ouvintes visionários.</p>
                    </div>
                 </div>
              </div>

              <div className="w-full lg:w-1/2">
                 <div className="relative aspect-[4/3] bg-[#111] p-2 border border-white/10">
                    <div className="absolute inset-0 overflow-hidden opacity-60">
                         <img src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop" alt="Radio Studio" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-full h-full border border-white/5 flex flex-col justify-between p-6 relative z-10">
                            <div className="flex justify-between items-start">
                                <div className="bg-red-600 text-white text-xs font-bold px-2 py-1 uppercase tracking-wider animate-pulse">On Air</div>
                                <i className="fas fa-signal text-white/50"></i>
                            </div>
                            <div className="text-right">
                                <h3 className="text-4xl font-display font-bold text-white">102.4 <span className="text-boros-orange">BPM</span></h3>
                                <p className="text-gray-400 text-xs uppercase tracking-widest">Transmissão Digital</p>
                            </div>
                        </div>
                    </div>
                 </div>
              </div>

           </div>
        </div>
      </section>

      {/* ================= TRANSITION / SEPARATOR ================= */}
      <div className="bg-[#0a0a12] py-12 flex justify-center items-center relative overflow-hidden">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent absolute"></div>
          <div className="bg-[#0a0a12] px-8 relative z-10 flex items-center gap-4">
            <span className="w-2 h-2 bg-boros-orange rounded-full"></span>
            <span className="text-gray-600 text-sm tracking-[0.4em] font-display uppercase">Boros Group Network</span>
            <span className="w-2 h-2 bg-boros-teal rounded-full"></span>
          </div>
      </div>

      {/* ================= VISION SECTION (Independent Product 2) ================= */}
      <section id="vision-section" className="bg-[#0f0f1a] relative">
         <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none overflow-hidden">
             <div className="absolute top-40 -right-20 w-[600px] h-[600px] bg-boros-teal/20 rounded-full blur-[150px]"></div>
         </div>

         {/* Vision Labs Component - The Creative Engine */}
         <VisionLabs onAddToCart={(prod, img) => addToCart(prod as Product, img)} />

         {/* Boros Store - The Commercial Output */}
         <div id="store" className="py-24 container mx-auto px-6 border-t border-white/5">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
               <div>
                 <h2 className="text-5xl font-display font-bold text-white mb-2">BOROS <span className="text-boros-teal">STORE</span></h2>
                 <p className="text-boros-teal/80 text-lg max-w-md">Coleção física inspirada na estética digital. Roupas personalizadas e limited drops.</p>
               </div>
               <div className="flex gap-4">
                   <button className="px-6 py-2 border border-white/10 bg-white/5 hover:bg-white/10 rounded-full text-sm font-bold transition-colors">Todos</button>
                   <button className="px-6 py-2 border border-white/10 bg-transparent hover:bg-white/5 rounded-full text-sm text-gray-400 hover:text-white transition-colors">Limited</button>
                   <button className="px-6 py-2 border border-white/10 bg-transparent hover:bg-white/5 rounded-full text-sm text-gray-400 hover:text-white transition-colors">Custom</button>
               </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group relative bg-[#151520] rounded-none overflow-hidden border border-white/5 hover:border-boros-teal/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,196,204,0.1)]">
                {/* Image Container */}
                <div className="aspect-[4/5] overflow-hidden relative bg-gray-900">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                  
                  <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <span className="bg-boros-teal text-black text-[10px] font-bold px-2 py-1 uppercase tracking-wider">Boros Vision</span>
                  </div>
                </div>
                
                {/* Product Info */}
                <div className="p-5 relative">
                  <button 
                    onClick={() => addToCart(product)}
                    className="absolute -top-6 right-4 w-12 h-12 bg-boros-teal rounded-full flex items-center justify-center text-black shadow-lg scale-0 group-hover:scale-100 transition-transform duration-300 cursor-pointer hover:bg-white"
                  >
                      <i className="fas fa-cart-plus"></i>
                  </button>
                  
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Collection 01</p>
                  <h3 className="font-bold text-lg text-white group-hover:text-boros-teal transition-colors mb-2 leading-tight">{product.name}</h3>
                  <p className="font-display text-white/90">R$ {product.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
            </div>
            
            <div className="mt-16 text-center">
                <button className="px-10 py-4 bg-white/5 border border-white/10 hover:bg-boros-teal hover:text-black hover:border-boros-teal transition-all duration-300 font-bold uppercase tracking-widest text-sm">
                    Ver Coleção Completa
                </button>
            </div>
         </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-16 border-t border-white/10 text-sm text-gray-500">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
              <div className="text-center md:text-left">
                  <div className="flex justify-center md:justify-start mb-6">
                    <BorosLogo className="w-12 h-12" />
                  </div>
                  <p className="max-w-xs mx-auto md:mx-0 leading-relaxed">
                      Ecossistema digital unificado: Áudio de alta fidelidade e Design generativo.
                  </p>
              </div>
              
              <div className="flex justify-center gap-8 font-bold text-gray-300 items-center">
                  <a href="#radio-section" className="hover:text-boros-orange transition-colors uppercase tracking-wider">Radio</a>
                  <span className="text-white/10">|</span>
                  <a href="#vision-section" className="hover:text-boros-teal transition-colors uppercase tracking-wider">Vision</a>
                  <span className="text-white/10">|</span>
                  <a href="#store" className="hover:text-white transition-colors uppercase tracking-wider">Store</a>
              </div>

              <div className="flex flex-col items-center md:items-end gap-4">
                 <p className="text-xs font-bold uppercase tracking-widest">Siga-nos</p>
                 <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#C13584] hover:text-white transition-colors"><i className="fab fa-instagram"></i></a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#1DA1F2] hover:text-white transition-colors"><i className="fab fa-twitter"></i></a>
                    <a href="https://www.youtube.com/@radioboros" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#FF0000] hover:text-white transition-colors"><i className="fab fa-youtube"></i></a>
                 </div>
              </div>
           </div>
           
           <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
               <p>&copy; 2024 Boros Group. System Online.</p>
               <div className="flex gap-6">
                   <a href="#" className="hover:text-white">Termos</a>
                   <a href="#" className="hover:text-white">Privacidade</a>
               </div>
           </div>
        </div>
      </footer>

      <RadioPlayer onToggleSchedule={() => setIsScheduleOpen(true)} />
    </div>
  );
};

export default App;
