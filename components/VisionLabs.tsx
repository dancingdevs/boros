import React, { useState } from 'react';
import { generateConceptArt } from '../services/geminiService';
import { Product } from '../types';

type ProductType = 'tshirt' | 'hoodie' | 'board';

interface VisionLabsProps {
    onAddToCart: (product: Partial<Product>, customImage: string) => void;
}

export const VisionLabs: React.FC<VisionLabsProps> = ({ onAddToCart }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductType>('tshirt');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const imageBase64 = await generateConceptArt(prompt);
      setGeneratedImage(imageBase64);
    } catch (err) {
      setError("Falha ao gerar o design. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = () => {
      if (!generatedImage) return;
      
      const basePrice = selectedProduct === 'hoodie' ? 189.90 : selectedProduct === 'board' ? 299.90 : 99.90;
      const name = selectedProduct === 'board' ? 'Custom Skate Deck' : selectedProduct === 'hoodie' ? 'Custom Cyber Hoodie' : 'Custom Graphic Tee';

      onAddToCart({
          id: Date.now(), // Temporary ID
          name: name,
          price: basePrice,
          category: 'custom',
          image: 'https://picsum.photos/400/400?grayscale' // Fallback for list view, but CartSidebar uses customImage prop
      }, generatedImage);
  };

  const renderProductMask = () => {
      switch(selectedProduct) {
          case 'tshirt':
              return (
                  <svg viewBox="0 0 512 512" className="w-full h-full fill-current text-[#111]">
                      <path d="M378.5,64.5l-65.7-13.8c-10.5-2.2-21.3,1.8-27.5,10.3L256,98.6l-29.3-37.6c-6.2-8.5-17-12.5-27.5-10.3L133.5,64.5 c-17.8,3.7-29.4,20.8-26.6,38.8l12.6,81.6c1.9,12.3,11.9,21.7,24.2,22.8l21.4,1.9v218c0,13.3,10.7,24,24,24h133.8 c13.3,0,24-10.7,24-24v-218l21.4-1.9c12.3-1.1,22.3-10.5,24.2-22.8l12.6-81.6C407.9,85.3,396.3,68.2,378.5,64.5z" fillOpacity="0.9"/>
                   </svg>
              );
          case 'hoodie':
              return (
                 <svg viewBox="0 0 512 512" className="w-full h-full fill-current text-[#111]">
                     <path d="M156.7,122.3c-4.8-3.5-10.8-4.6-16.6-3.2l-30,7.2c-10.7,2.6-18.5,12-19.1,23l-2.3,44.2 c-0.4,7.4,3.3,14.4,9.6,18.2c0.8,0.5,6.5,3.8,6.5,3.8l14.9,134.2c1.1,10.2,9.7,18.1,20,18.1h42.2V122.3H156.7z" fillOpacity="0.9"/>
                     <path d="M330.1,368v-40.6h42.2c10.2,0,18.9-7.9,20-18.1l14.9-134.2c0,0,5.7-3.3,6.5-3.8c6.3-3.8,10-10.8,9.6-18.2l-2.3-44.2 c-0.6-11-8.4-20.4-19.1-23l-30-7.2c-5.8-1.4-11.8-0.3-16.6,3.2h-25.2V368H330.1z" fillOpacity="0.9"/>
                     <path d="M256,26.7C218.5,26.7,186.9,53.3,186.9,88v34.3h138.2V88C325.1,53.3,293.5,26.7,256,26.7z" fillOpacity="0.9"/>
                     <rect x="186.9" y="126.3" width="138.2" height="241.7" fillOpacity="0.9"/>
                 </svg>
              );
          case 'board':
              return (
                  <svg viewBox="0 0 200 600" className="w-full h-full fill-current text-[#111]">
                      <path d="M100,10 C150,10 180,50 180,100 V500 C180,550 150,590 100,590 C50,590 20,550 20,500 V100 C20,50 50,10 100,10 Z" fillOpacity="0.9"/>
                  </svg>
              )
          default:
              return null;
      }
  }

  return (
    <section id="vision" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-boros-purple/5 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-boros-orange/5 blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-boros-teal to-white">BOROS</span> VISION LABS
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Crie sua própria moda conceitual. Utilize nossa IA para gerar estampas exclusivas para a linha Boros.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start justify-center">
          
          {/* Controls */}
          <div className="w-full lg:w-1/3 space-y-6 p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 shadow-xl">
            
            {/* Product Selector */}
            <div className="flex bg-black/40 rounded-lg p-1 border border-white/5">
                {(['tshirt', 'hoodie', 'board'] as ProductType[]).map((type) => (
                    <button
                        key={type}
                        onClick={() => setSelectedProduct(type)}
                        className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
                            selectedProduct === type 
                            ? 'bg-boros-teal text-black shadow-md' 
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        {type === 'board' ? 'Skate' : type}
                    </button>
                ))}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-boros-orange uppercase tracking-wider">Seu Conceito</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex: Crânio cibernético com neon rosa, estilo glitch art..."
                className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:border-boros-teal focus:ring-1 focus:ring-boros-teal outline-none transition-all h-32 resize-none"
              />
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isLoading || !prompt.trim()}
              className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest transition-all ${
                isLoading 
                  ? 'bg-gray-800 cursor-not-allowed text-gray-500' 
                  : 'bg-gradient-to-r from-boros-orange to-red-600 text-white hover:shadow-[0_0_20px_rgba(255,107,53,0.4)] hover:scale-[1.02]'
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <i className="fas fa-circle-notch fa-spin"></i> Processando IA...
                </span>
              ) : (
                <span><i className="fas fa-wand-magic-sparkles mr-2"></i> Materializar Arte</span>
              )}
            </button>
            
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
            
            <div className="pt-4 border-t border-white/5 text-center">
               <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                 Design Gerativo v2.5 • Modelo Gemini Flash
               </p>
            </div>
          </div>

          {/* Preview Area */}
          <div className="w-full lg:w-1/3 flex justify-center">
            <div className={`relative bg-[#1a1a20] rounded-2xl border border-white/5 shadow-2xl flex items-center justify-center overflow-hidden group transition-all duration-500 ${selectedProduct === 'board' ? 'w-40 h-[500px]' : 'w-96 h-96'}`}>
               
               {/* Product Mockup Shape */}
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 opacity-90 px-4 transition-all duration-300">
                   {renderProductMask()}
               </div>

               <div className="absolute inset-0 flex items-center justify-center z-10 p-12">
                  {generatedImage ? (
                    <img 
                        src={generatedImage} 
                        alt="Generated Design" 
                        className={`w-full h-full object-contain mix-blend-screen filter brightness-110 contrast-125 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]
                            ${selectedProduct === 'board' ? 'rotate-90 scale-150' : ''}
                        `} 
                    />
                  ) : (
                     <div className="text-center opacity-20">
                        <i className={`fas ${selectedProduct === 'tshirt' ? 'fa-shirt' : selectedProduct === 'board' ? 'fa-grip-lines-vertical' : 'fa-user-astronaut'} text-6xl mb-2`}></i>
                        <p className="text-xs uppercase tracking-widest font-bold">Aguardando Input</p>
                     </div>
                  )}
               </div>
               
               {/* Actions */}
               {generatedImage && (
                 <div className="absolute bottom-4 left-0 w-full flex justify-center gap-2 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button 
                    onClick={handleAddToCart}
                    className="bg-boros-teal text-black text-xs font-bold px-4 py-2 rounded shadow-lg hover:bg-white transition-colors uppercase tracking-wider flex items-center gap-2">
                       <i className="fas fa-cart-plus"></i> Pré-venda
                   </button>
                   <button className="bg-white text-black text-xs font-bold px-4 py-2 rounded shadow-lg hover:bg-gray-200 transition-colors">
                       <i className="fas fa-share-alt"></i>
                   </button>
                 </div>
               )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
