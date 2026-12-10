import React from 'react';

// --- COMPOSANT PRINCIPAL ---
const NewsSection = () => {
  return (
    <div className="w-full bg-[#f8f8f8] font-sans">
      <section className="max-w-[1440px] mx-auto px-4 md:px-12 py-10 md:py-20">
        
        {/* Bannière Newsletter */}
        <div className="bg-cosyYellow rounded-[1rem] p-6 md:p-16 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
          
          {/* Texte : Ajustement de l'alignement et de la taille sur mobile */}
          <div className="flex flex-col gap-4 z-10 w-full md:max-w-xl text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1A1A1A] leading-tight">
              Subscribe to Our Email <br className="hidden md:block" /> & Get 25% OFF
            </h2>
            <p className="text-[#1A1A1A]/70 font-medium text-sm md:text-base">
              If you're in e-commerce, you already know the stock updates you're sending
            </p>

            <div className="flex bg-white p-1.5 md:p-2 rounded-xl mt-4 w-full max-w-md mx-auto md:mx-0 shadow-lg">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-3 md:px-4 py-2 md:py-3 outline-none text-xs md:text-sm text-gray-700 bg-transparent min-w-0"
              />
              <button className="bg-[#1A1A1A] text-white px-4 md:px-8 py-2 md:py-3 rounded-lg font-bold text-xs md:text-sm hover:bg-gray-800 transition-colors shrink-0">
                Subscribe
              </button>
            </div>
          </div>

          {/* Cercles décoratifs */}
        <div className="absolute right-0 top-0 w-full h-full pointer-events-none z-0">
            <div className="absolute bg-white right-[6%] md:right-[8%] top-[20%] w-[120px] h-[120px] md:w-[180px] md:h-[180px] rounded-full opacity-60 md:opacity-100"></div>
            <div className="absolute bg-white right-[25%] md:right-[34%] top-[75%] md:top-[65%] w-[70px] h-[70px] md:w-[100px] md:h-[100px] rounded-full opacity-60 md:opacity-100"></div>
        </div>

          {/* Image décorative */}
          <div className="relative z-10 mt-10 md:mt-0 h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] -mb-6 md:-mb-16">
            <img 
              src="/public/belle.png" 
              alt="Promo" 
              className="h-full w-auto object-contain mx-auto"
            />
          </div>
          
        </div>
      </section>
    </div>
  );
};

export default NewsSection;