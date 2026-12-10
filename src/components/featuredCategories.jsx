import React from 'react'
import { ArrowRight, ChevronRight } from 'lucide-react'

const FeaturedCategories = () => {
  return (
    <section className="w-full pt-8  md:py-12 bg-[#FDFBF4] ">
      <div className="max-w-[1440px] pb-[160px] mx-auto px-6  md:px-12  ">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* --- BLOC GAUCHE : FEATURED CATEGORIES --- */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-4 md:p-8 shadow-sm border border-gray-50">
            <div className="flex justify-between items-center mb-6 md:mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-cosyBlack">Featured Categories</h2>
              <button className="bg-cosyBlack text-white px-4 py-2 rounded-lg flex items-center gap-2 text-xs md:text-sm font-bold hover:bg-opacity-90 transition-all">
                <a href="#shop">Shop Now</a><ArrowRight size={16} />
              </button>
            </div>

            {/* Changement : 2 colonnes sur mobile, 3 sur tablette, 4 sur desktop */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
              <CategoryCard icon="/smart_watch.png" title="Smart Watches" items="52" />
              <CategoryCard icon="/head.png" title="Head Phone" items="15" active />
              <CategoryCard icon="/macbook.png" title="Macbook Pro" items="05" />
              <CategoryCard icon="/charger.png" title="Charger & Cables" items="50" />
              <CategoryCard icon="/security.png" title="Security Cameras" items="70" />
              <CategoryCard icon="/wireless.png" title="Wireless Speaker" items="25" />
              <CategoryCard icon="/home.png" title="Home Appliances" items="40" />
              <CategoryCard icon="/outdoor.png" title="Health & Outdoors" items="30" />
            </div>
          </div>

          {/* --- BLOC DROITE : SHOP BY BRANDS --- */}
          <div className="lg:col-span-4 bg-white rounded-2xl p-4 md:p-8 shadow-sm border border-gray-50 flex flex-col">
            <h2 className="text-xl md:text-2xl font-bold text-cosyBlack mb-6 md:mb-8">Shop by Brands</h2>
            
            <div className="grid grid-cols-3 gap-3 md:gap-4 flex-1">
              <BrandCard logo="/apple.png" name="Apple" />
              <BrandCard logo="/adidas.png" name="Addidas" shadow />
              <BrandCard logo="/rolex.png" name="Rolex" />
              <BrandCard logo="/xiaomi.png" name="Xiaomi" />
              <BrandCard logo="/amazift_icon.png" name="Amazfit" />
              <BrandCard logo="/oneplus.png" name="OnePlus" />
              <BrandCard logo="/samsung.png" name="Samsung" />
              <BrandCard logo="/kiselect_icon.png" name="Kieslect" />
              <BrandCard logo="/infinix_icon.png" name="Infinix" />
            </div>

            <button className="w-full mt-6 md:mt-8 bg-cosyYellow text-cosyBlack py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all text-sm">
              See All Shop Brand <ArrowRight size={18} />
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

const CategoryCard = ({ icon, title, items, active }) => (
  <div className={`
    group cursor-pointer p-4 md:p-6 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center text-center bg-white
    ${active ? 'border-cosyYellow shadow-lg' : 'border-gray-100 hover:border-cosyYellow hover:shadow-md'}
  `}>
    {/* Taille d'image réduite sur mobile */}
    <div className="h-16 md:h-20 w-full flex items-center justify-center mb-3 md:mb-4">
      <img 
        src={icon} 
        alt={title} 
        className="h-12 md:h-16 w-auto object-contain mx-auto transition-transform group-hover:scale-110" 
      />
    </div>

    <h4 className="font-bold text-[13px] md:text-[15px] text-cosyBlack mb-1 truncate w-full px-1">{title}</h4>
    <p className="text-[9px] md:text-[11px] text-gray-400 font-medium">{items} Items Available</p>
    
    <div className={`
      mt-4 md:mt-6 w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center transition-all duration-300
      ${active 
        ? 'bg-cosyYellow text-cosyBlack shadow-sm' 
        : 'bg-gray-50 text-gray-300 group-hover:bg-cosyYellow group-hover:text-cosyBlack'}
    `}>
      <ChevronRight size={16} md:size={18} strokeWidth={3} />
    </div>
  </div>
)

const BrandCard = ({ logo, name, shadow }) => (
  <div className={`
    aspect-square border border-gray-100 rounded-xl flex flex-col items-center justify-center p-2 md:p-4 cursor-pointer transition-all group
    ${shadow ? 'shadow-xl border-transparent scale-105 bg-white' : 'bg-white hover:border-cosyYellow'}
  `}>
    <div className="h-10 md:h-12 w-full flex items-center justify-center mb-1 md:mb-2">
      <img 
        src={logo} 
        alt={name} 
        className="h-8 md:h-10 w-auto object-contain transition-all duration-300 mx-auto" 
      />
    </div>
    <span className="text-[9px] md:text-[11px] font-bold text-gray-500 group-hover:text-cosyBlack">{name}</span>
  </div>
)

export default FeaturedCategories