import React from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

// --- 1. SOUS-COMPOSANT : ProductCard ---
const ProductCard = ({ image, category, title, price }) => (
  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 group transition-all duration-300 hover:shadow-lg hover:border-cosyOrange/20">
    
    <div className="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-lg bg-gray-50 flex items-center justify-center p-2">
      <img src={image} alt={title} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300" />
    </div>

    <div className="flex-1 flex flex-col gap-1">
      <span className="text-cosyOrange text-[10px] font-bold uppercase tracking-wider">
        {category}
      </span>

      <h4 className="text-[12px] md:text-[13px] font-bold text-cosyBlack leading-tight line-clamp-2 mb-1">
        {title}
      </h4>

      <div className="flex items-center gap-0.5 mb-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`w-2.5 h-2.5 md:w-3 md:h-3 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
        ))}
      </div>

      <div className="flex items-center justify-between mt-1">
        <span className="text-xs md:text-sm font-bold text-red-500">
          ${price.toFixed(2)}
        </span>
        
        <button className="bg-white border border-gray-200 text-gray-700 text-[9px] md:text-[10px] font-bold px-2 md:px-3 py-1.5 rounded hover:bg-cosyBlack hover:text-white transition-all shadow-sm">
          Add to Cart
        </button>
      </div>
    </div>
  </div>
);

// --- 2. COMPOSANT PRINCIPAL ---
const FeaturedProducts = () => {
  return (
    <section className="w-full py-10 md:py-16 bg-[#f8f8f8]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-[2fr,1fr] gap-6 md:gap-10">
          
          {/* PARTIE GAUCHE : PRODUITS */}
          <div className="bg-white p-5 md:p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6 md:mb-8 pb-4 border-b border-gray-100">
              <h2 className="text-lg md:text-xl font-bold text-cosyBlack">Featured Products</h2>
              <div className="flex items-center gap-2">
                <button className="border border-gray-200 rounded p-1.5 text-gray-400 hover:bg-gray-50"><ChevronLeft className="w-4 h-4" /></button>
                <button className="bg-cosyBlack text-white rounded p-1.5 hover:bg-cosyOrange"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 md:gap-y-6">
              <ProductCard image="/public/to.png" category="Gadgets" title="Google Pixel 7a - 5G Android Phone" price={499.00} />
              <ProductCard image="/public/amazfit_gits.png" category="Smartwatches" title="Amazfit GTR 4 Limited Edition" price={249.99} />
              <ProductCard image="/public/montre3.png" category="Smartwatches" title="Apple Watch Ultra - Ocean Band" price={799.00} />
              <ProductCard image="/public/ama.png" category="Audio" title="Samsung Galaxy Buds2 Pro" price={179.99} />
              <ProductCard image="/public/montre2.png" category="Computers" title="MacBook Air M2 - 13.6-inch" price={1099.00} />
              <ProductCard image="/public/montre4.png" category="Smartwatches" title="Xiaomi Redmi Watch 3 Active" price={49.50} />
            </div>
          </div>

          {/* PARTIE DROITE : BANNIÈRES */}
          <div className="flex flex-col gap-6">
           
            {/* BANNIÈRE SMART WATCH */}
            <div className="bg-[#1A1A1A] p-8 md:p-10 rounded-2xl flex relative overflow-hidden h-[350px] md:h-[400px]">
  
                <div className="flex flex-col gap-0 max-w-[70%] md:max-w-[60%] z-20">
    
                    <div className="flex flex-col gap-0 mb-4">
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-8 h-[2px] bg-orange-600"></div>
                            <span className="text-white font-serif italic text-xs md:text-sm">Special Offer</span>
                        </div>
        
                        <h3 className="text-2xl md:text-3xl font-bold text-white leading-[0.9] tracking-tight">
                            Smart Watch
                        </h3>
                    </div>
    
                    <div className="mb-8">
                        <p className="text-gray-400 text-[11px] md:text-[12px]">
                            Electronics Products Discount <span className="text-orange-600 font-bold ml-1">40% OFF</span>
                        </p>
                    </div>

                    <button className="bg-[#F5A623] text-black rounded-md px-5 md:px-6 py-2 text-xs md:text-sm font-bold hover:bg-orange-500 w-fit transition-colors">
                        <a href="#shop">Shop Now</a>
                    </button>
                </div>

                <div className="absolute right-[-10px] bottom-[20px] w-[200px] md:w-[260px] z-10">
                    <img src="/public/montre0.png" alt="Smart Watch" className="w-full h-full object-contain" />
                </div>
  
                <div className="absolute right-0 top-0 w-full h-full opacity-5 pointer-events-none z-0">
                    <div className="absolute right-[5%] top-[40%] w-[150px] md:w-[200px] h-[150px] md:h-[200px] border border-white rounded-full"></div>
                    <div className="absolute right-[10%] top-[42%] w-[150px] md:w-[200px] h-[150px] md:h-[200px] border border-white rounded-full"></div>
                </div>
            </div>

            {/* BANNIÈRE BEATS STUDIO */}
            <div className="bg-[#FFF0F0] p-6 md:p-8 rounded-2xl flex relative overflow-hidden h-[200px] md:h-[220px]">
              <div className="flex flex-col gap-1 md:gap-2 z-20">
                <span className="text-red-500 font-bold text-xs italic">Special Offer</span>
                <h3 className="text-xl md:text-2xl font-extrabold text-cosyBlack">Beats Studio Pro</h3>
                <p className="text-gray-600 text-[10px] md:text-[11px] mb-4">Best Dresses Discount <span className="text-red-500 font-bold">40% OFF</span></p>
                <button className="bg-cosyBlack text-white rounded-md px-4 md:px-5 py-2 text-[10px] md:text-xs font-bold hover:bg-gray-800 w-fit"><a href="#shop">Shop Now</a></button>
              </div>
              <div className="absolute right-[-10px] bottom-[-10px] w-[140px] md:w-[180px] z-10">
                <img src="/public/haerphone_blanc.png" alt="Beats" className="w-full h-full object-contain" />
              </div>
            </div>

        </div>
    </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;