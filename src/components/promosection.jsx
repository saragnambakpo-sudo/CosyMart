import React from 'react'

const PromoSection = () => {
  return (
    <section className="w-full pb-12 -mt-[130px] bg-transparent relative z-20 overflow-hidden">
      {/* Texture d'arrière-plan  */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg viewBox="0 0 1440 800" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,149.3C672,149,768,203,864,218.7C960,235,1056,213,1152,186.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" fill="#E9C46A"></path>
        </svg>
      </div>

      <div className="max-w-[1440px]  mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        
        {/* BLOC 1 : APP DOWNLOAD */}
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-50 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-black text-cosyBlack leading-tight mb-4">
            CosyMart User Friendly <br /> App Available
          </h2>
          <p className="text-gray-500 text-sm md:text-base mb-8 max-w-sm">
            Appropriately monetize one-to-one interfaces rather than Competently disinter mediate backward.
          </p>
          
          <div className="flex flex-wrap gap-4">
  {/* Bouton Google Play */}
  <button className="bg-cosyYellow hover:bg-orange-200 transition-all px-4 py-2 rounded-lg flex items-center gap-3 shadow-md hover:scale-105 group">
    <img 
      src="/public/play store ☆ black.png" 
      alt="Google Play" 
      className="h-10 w-10 object-contain brightness-0 invert -pl-2" 
    />
    <div className="flex flex-col items-start leading-none text-white">
      <span className="text-[10px] uppercase font-medium">Get it on</span>
      <span className="text-lg font-bold">Google Play</span>
    </div>
  </button>

  {/* Bouton App Store */}
  <button className="bg-[#1A1C24] hover:bg-black transition-all px-4 py-2 rounded-lg flex items-center gap-3 shadow-md hover:scale-105 group">
    <img 
      src="/public/apple_icon.png" 
      alt="App Store" 
      className="h-8 w-8 object-contain brightness-0 invert" 
    />
    <div className="flex flex-col items-start leading-none text-white">
      <span className="text-[10px] uppercase font-medium">Download on the</span>
      <span className="text-lg font-bold">App Store</span>
    </div>
  </button>
</div>
        </div>

        {/* BLOC 2 */}
        <div className="bg-[#111] rounded-2xl relative overflow-hidden min-h-[300px] flex items-center p-8 md:p-12 shadow-xl group">
          {/* Effet de texture vagues sur le noir */}
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>
          
          <div className="relative z-10 w-full md:w-1/2">
            <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-[1px] bg-cosyYellow"></span>
                <span className="text-cosyYellow text-xs font-bold italic tracking-widest uppercase">Weekly Best Selling</span>
            </div>
            <h2 className="text-white text-3xl md:text-5xl font-black mb-6">
                WOO! <span className="text-cosyYellow">Flash Sale</span>
            </h2>

            {/* Timer Flash Sale */}
            <div className="flex gap-4 mb-8">
              <FlashTimerUnit value="40" label="Days" />
              <FlashTimerUnit value="16" label="Hours" />
              <FlashTimerUnit value="56" label="Minute" />
              <FlashTimerUnit value="30" label="Seconds" />
            </div>

            <button className="bg-cosyYellow text-cosyBlack font-extrabold px-8 py-3 rounded-md hover:bg-yellow-500 transition-all uppercase text-sm">
             <a href="#shop">Shop Now</a>
            </button>
          </div>

          {/* Image Montres (Droite) */}
          <div className="absolute right-0 bottom-0 w-1/2 h-full hidden md:flex items-center justify-end pr-4 lg:pr-8">
            <img 
              src="/public/amazfit_hear.png" 
              alt="Flash Sale Watches" 
              className="h-[90%] object-contain group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

      </div>
    </section>
  )
}

const FlashTimerUnit = ({ value, label }) => (
    <div className="flex flex-col">
        <span className="text-white text-xl md:text-2xl font-bold leading-none">{value}</span>
        <span className="text-gray-500 text-[10px] uppercase font-bold tracking-tighter mt-1">{label}</span>
    </div>
)

export default PromoSection