import React from 'react';
import { Product } from '../types';

interface CartItem extends Product {
  cartId: string; // unique id for cart instance
  size?: string;
  customImage?: string; // Base64 string if it's a custom design
}

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (cartId: string) => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, items, onRemoveItem }) => {
  const total = items.reduce((acc, item) => acc + item.price, 0);

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[150] transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>

      {/* Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#0f0f1a] border-l border-boros-teal/20 z-[250] shadow-[-20px_0_50px_rgba(0,0,0,0.8)] transform transition-transform duration-500 ease-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-[#0f0f1a] to-[#151520]">
          <div className="flex items-center gap-3">
            <i className="fas fa-box-open text-boros-teal"></i>
            <h2 className="text-xl font-display font-bold text-white tracking-widest">THE STASH</h2>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-600 space-y-4 opacity-50">
               <i className="fas fa-shopping-basket text-6xl mb-4"></i>
               <p className="text-sm font-bold uppercase tracking-widest">Seu stash está vazio</p>
               <button onClick={onClose} className="text-boros-teal text-xs underline hover:text-white">Voltar à loja</button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.cartId} className="bg-white/5 border border-white/5 rounded flex gap-4 p-3 hover:border-boros-teal/30 transition-colors group relative overflow-hidden">
                 {/* Item Image */}
                 <div className="w-20 h-24 bg-black shrink-0 overflow-hidden rounded-sm relative">
                    <img 
                        src={item.customImage || item.image} 
                        alt={item.name} 
                        className={`w-full h-full object-cover ${item.customImage ? 'mix-blend-screen brightness-125' : 'opacity-80'}`} 
                    />
                    {item.customImage && (
                        <div className="absolute bottom-0 left-0 w-full bg-boros-teal text-black text-[8px] font-bold text-center py-0.5 uppercase">
                            Custom AI
                        </div>
                    )}
                 </div>

                 {/* Item Details */}
                 <div className="flex-1 flex flex-col justify-between">
                    <div>
                        <h4 className="text-white font-bold text-sm leading-tight mb-1">{item.name}</h4>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">{item.category} • {item.size || 'L'}</p>
                    </div>
                    <div className="flex justify-between items-end">
                        <span className="font-mono text-boros-teal font-bold">R$ {item.price.toFixed(2)}</span>
                        <button 
                            onClick={() => onRemoveItem(item.cartId)}
                            className="text-gray-600 hover:text-red-500 transition-colors text-xs uppercase font-bold"
                        >
                            <i className="fas fa-trash-alt mr-1"></i> Remover
                        </button>
                    </div>
                 </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        <div className="p-6 border-t border-white/10 bg-[#0a0a12]">
            <div className="flex justify-between items-center mb-6">
                <span className="text-gray-400 text-sm uppercase font-bold">Subtotal</span>
                <span className="text-2xl font-display font-bold text-white">R$ {total.toFixed(2)}</span>
            </div>
            <button 
                disabled={items.length === 0}
                className={`w-full py-4 font-bold uppercase tracking-[0.2em] transition-all ${
                    items.length === 0 
                    ? 'bg-gray-800 text-gray-600 cursor-not-allowed' 
                    : 'bg-boros-teal text-black hover:bg-white hover:shadow-[0_0_20px_rgba(0,196,204,0.4)]'
                }`}
            >
                Checkout Secure <i className="fas fa-lock ml-2 text-xs"></i>
            </button>
            <p className="text-[10px] text-center text-gray-600 mt-4 uppercase tracking-widest">
                Criptografia End-to-End ativada
            </p>
        </div>
      </div>
    </>
  );
};
