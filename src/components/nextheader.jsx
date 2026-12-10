import React from 'react'
import { Menu, Apple, Watch, Home, Headphones, Gamepad, Camera, Tv, Smartphone, Cpu, ChevronRight } from 'lucide-react'

const NextHeader = () => {
  return (
    <section className="max-w-[1440px] mx-auto px-4 md:px-12 py-4 md:py-8 bg-[#F8F8F8]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* MENU LATÉRAL  */}
        <div className="hidden lg:block lg:col-span-3 bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden h-fit">
          {/* Titre Jaune */}
          <div className="bg-cosyYellow p-4 flex items-center gap-3 font-bold text-cosyBlack">
            <Menu size={20} />
            <span>Shop By Categories</span>
          </div>

          {/* Liste des catégories */}
          <ul className="py-2">
            <CategoryItem icon={<Apple size={18}/>} label="Apple Collection" />
            <CategoryItem icon={<Watch size={18}/>} label="Smart watch & Gadgets" />
            {/* Item Actif (Noir) */}
            <li className="flex items-center justify-between px-4 py-3 bg-cosyBlack text-white cursor-pointer mx-2 rounded-md">
              <div className="flex items-center gap-3">
                <Home size={18} />
                <span className="text-sm font-medium">Home Appliance</span>
              </div>
              <ChevronRight size={14} />
            </li>
            <CategoryItem icon={<Headphones size={18}/>} label="Headphone & Speaker" />
            <CategoryItem icon={<Gamepad size={18}/>} label="Game Pad & Console" />
            <CategoryItem icon={<Camera size={18}/>} label="Cameras & Lens" />
            <CategoryItem icon={<Tv size={18}/>} label="TV & Audios" />
            <CategoryItem icon={<Smartphone size={18}/>} label="Phone Case & Accessories" />
            <CategoryItem icon={<Cpu size={18}/>} label="Digital Electronics" />
          </ul>
        </div>

        {/* BANNIÈRE PRINCIPALE op */}
        <div className="col-span-1 lg:col-span-9 bg-[#1A1A1A] rounded-2xl p-6 md:p-12 relative overflow-hidden flex items-center min-h-[350px] md:min-h-[450px]">
          
          {/* Texte de la bannière */}
          <div className="relative z-20 w-full lg:max-w-lg text-center lg:text-left">
            <p className="text-cosyYellow italic font-medium mb-2 md:mb-4 text-sm md:text-base">
              // New Fashion Collection-2023
            </p>
            <h2 className="text-white text-2xl md:text-4xl lg:text-5xl font-black leading-tight mb-4 md:mb-6">
              Styles Accessories <br className="hidden md:block" /> & New Gadgets
            </h2>
            <p className="text-gray-400 text-xs md:text-sm mb-6 md:mb-10 leading-relaxed max-w-md mx-auto lg:mx-0">
              Technologies to processes, from B2C to book invest <br className="hidden lg:block" /> 
              E-Commerce computer science background.
            </p>
            <button className="bg-cosyYellow text-cosyBlack font-bold py-3 md:py-4 px-8 md:px-10 rounded-md hover:bg-yellow-500 transition-all uppercase text-xs md:text-sm shadow-lg shadow-yellow-500/10">
              <a href="#shop">Shop Now</a>
            </button>
          </div>

          {/* Image du produit (la montre) */}
          <div className="absolute right-0 lg:right-10 top-1/2 -translate-y-1/2 w-[250px] md:w-[350px] lg:w-[400px] opacity-20 lg:opacity-100 z-10 pointer-events-none lg:pointer-events-auto">
            <img 
              src="/montre0.png" 
              alt="Smartwatch" 
              className="w-full object-contain drop-shadow-2xl"
            />
          </div>
          
          {/* Décoration cercles - Caché sur petit mobile pour plus de clarté */}
          <div className="absolute right-0 top-0 w-full h-full opacity-5 lg:opacity-10 pointer-events-none hidden sm:block">
            <div className="absolute right-[5%] lg:right-[10%] top-[16%] w-[250px] lg:w-[350px] h-[250px] lg:h-[350px] border border-white rounded-full"></div>
            <div className="absolute right-[3%] lg:right-[8%] top-[20%] w-[220px] lg:w-[300px] h-[220px] lg:h-[300px] border border-white rounded-full"></div>
            <div className="absolute right-[8%] top-[20%] w-[240px] lg:w-[320px] h-[240px] lg:h-[320px] border border-white rounded-full"></div>
            <div className="absolute right-[8%] top-[20%] w-[250px] lg:w-[330px] h-[250px] lg:h-[330px] border border-white rounded-full"></div>
          </div>
        </div>

      </div>
    </section>
  )
}

const CategoryItem = ({ icon, label }) => (
  <li className="flex items-center gap-3 px-6 py-3 text-gray-600 hover:text-cosyYellow hover:bg-gray-50 cursor-pointer transition-all border-b border-gray-50 last:border-0">
    <span className="text-gray-400">{icon}</span>
    <span className="text-sm font-medium">{label}</span>
  </li>
)

export default NextHeader;