import React from 'react'
import { ChevronLeft, ChevronRight, Star, Eye, Heart, RefreshCw } from 'lucide-react'

const DealsSection = () => {
    return (
        <section className="w-full py-6 md:py-10 bg-[#F9F9F9]">
            <div className="max-w-[1440px] mx-auto px-4 md:px-12">
                
                {/* GRILLE PRINCIPALE : 1 colonne sur mobile, 12 sur desktop */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                          
                    {/* 1. CARTE PROMO GAUCHE : 12/12 mobile, 3/12 desktop */}
                    <div className="lg:col-span-3 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm flex flex-col h-full">
                        {/* Header Jaune  */}
                        <div className="bg-cosyYellow p-4 flex justify-between items-center text-cosyBlack h-[60px]">
                            <div className="flex items-center gap-2 font-bold text-sm">
                                <span className="text-lg">≡</span> Deals of the Week
                            </div>
                            <div className="flex gap-1">
                                <button className="p-1 bg-white/20 rounded hover:bg-white/40"><ChevronLeft size={16}/></button>
                                <button className="p-1 bg-black text-white rounded"><ChevronRight size={16}/></button>
                            </div>
                        </div>
                
                        <div className="p-6 flex flex-col items-center justify-between flex-1">
                            <div className="flex flex-col items-center w-full">
                                <img src="/kiselect.png" alt="Product" className="h-44 md:h-56 object-contain mb-6 transition-transform hover:scale-105" />
                                <h3 className="font-bold text-lg md:text-xl mb-2 text-center text-cosyBlack">Kiselect KS Smart Watch</h3>
                                <div className="flex gap-2 mb-6">
                                    <span className="text-gray-400 line-through text-sm md:text-base">80.00$</span>
                                    <span className="text-orange-600 font-bold text-base md:text-lg">50.00$</span>
                                </div>
                    
                                <div className="w-full mb-8">
                                    <div className="flex justify-between text-[11px] mb-2 text-gray-500 font-bold">
                                        <span>Available : 39</span>
                                    </div>
                                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div className="w-[40%] h-full bg-cosyYellow"></div>
                                    </div>
                                </div>
                            </div>
                
                            <div className="w-full flex flex-col items-center">
                                <p className="text-cosyYellow font-bold mb-4 italic text-[13px] md:text-[14px]">Hurry Up! Offers end In :</p>
                                <div className="flex gap-2 md:gap-4">
                                    <TimerUnit value="40" label="Days" />
                                    <TimerUnit value="16" label="Hours" />
                                    <TimerUnit value="56" label="Min" />
                                    <TimerUnit value="30" label="Sec" />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* 2. BLOC DE DROITE :  */}
                    <div className="lg:col-span-9 flex flex-col">

                        {/* Header avec onglets (Scroll horizontal sur mobile) */}
                        <div className="flex flex-col md:flex-row items-start md:items-center mb-6 md:mb-8 md:h-[60px] border-b border-gray-100 overflow-x-auto">
                             <h2 className="text-xl md:text-2xl font-bold text-cosyBlack md:mr-12 mb-4 md:mb-0 whitespace-nowrap px-2">Deals of the Week</h2>
                             <div className="flex gap-6 md:gap-10 text-xs md:text-sm font-medium text-gray-400 items-center pb-3 md:pb-0 px-2">
                                <div className="flex items-center gap-2 relative">
                                    <input 
                                        type="radio" 
                                        id="featured" 
                                        name="deal-tabs" 
                                        defaultChecked 
                                        className="w-4 h-4 cursor-pointer accent-cosyYellow" 
                                    />
                                    <label htmlFor="featured" className="text-cosyBlack font-bold cursor-pointer whitespace-nowrap">
                                        Featured Products
                                    </label>
                                </div>
                                <button className="hover:text-cosyBlack transition-colors whitespace-nowrap">New Arrivals</button>
                                <button className="hover:text-cosyBlack transition-colors whitespace-nowrap">Top Selling</button>
                            </div>
                        </div>

                        {/* Grille de produits : 1 col (mobile), 2 cols (tablette), 3 cols (desktop) */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 flex-1">
                            <ProductCard image="/strainght.png" name="Straight Talk Apple iPhone 11, 64GB Smartphone" oldPrice="2.250$" price="1.240$" />
                            <ProductCard image="/kiselect.png" name="Kieslect Ks Pro Calling Smart Watch" oldPrice="80.00$" price="70.00$" onSale />
                            <ProductCard image="/infinix_hot.png" name="Infinix Hot 12 Play Smartphone 4GB/64GB" oldPrice="4.560$" price="2.560$" />
                            <ProductCard image="/amazon_echo.png" name="Amazon Echo Dot 5th Gen Smart Speaker" oldPrice="6.264$" price="5.264$" onSale />
                            <ProductCard image="/lenevo_live.png" name="Lenovo Live Pods LP1S TWS New Edition" oldPrice="2.350$" price="1.350$" />
                            <ProductCard image="/imiki.png" name="IMIKI SF1E Calling Smart Watch" oldPrice="80.00$" price="50.00$" onSale />
                        </div>
                    </div>
                </div>
            </div>                                                               
        </section>
    )
}

const TimerUnit = ({ value, label }) => (
    <div className="flex flex-col items-center">
      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-gray-100 flex items-center justify-center font-bold text-xs md:text-sm shadow-sm bg-white">
        {value}
      </div>
      <span className="text-[9px] md:text-[10px] text-gray-400 mt-1 uppercase font-semibold">{label}</span>
    </div>
)

const ProductCard = ({ image, name, oldPrice, price, onSale }) => (
  <div className="bg-white p-4 md:p-5 rounded-2xl border border-gray-50 flex flex-col relative group hover:shadow-xl transition-all duration-300 h-full">
    {onSale && (
      <span className="absolute top-4 left-4 bg-orange-600 text-white text-[9px] px-2 py-0.5 rounded font-bold uppercase z-10">On Sale</span>
    )}
    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 lg:group-hover:opacity-100 transition-opacity z-10">
      <button className="p-2 bg-white rounded-full shadow-md border border-gray-100 hover:bg-cosyYellow"><RefreshCw size={14}/></button>
      <button className="p-2 bg-white rounded-full shadow-md border border-gray-100 hover:bg-cosyYellow"><Heart size={14}/></button>
      <button className="p-2 bg-white rounded-full shadow-md border border-gray-100 hover:bg-cosyYellow"><Eye size={14}/></button>
    </div>
    <div className="h-36 md:h-44 flex items-center justify-center mb-4 mt-2">
      <img src={image} alt={name} className="h-full object-contain group-hover:scale-105 transition-transform" />
    </div>
    <div className="flex gap-1 mb-2 text-cosyYellow">
      {[...Array(5)].map((_, i) => <Star key={i} size={10} className="fill-current" />)}
      <span className="text-[9px] text-gray-400 ml-1">120k Reviews</span>
    </div>
    <h4 className="text-[12px] md:text-[13px] font-bold text-cosyBlack line-clamp-2 mb-3 h-10">{name}</h4>
    <div className="flex gap-2 items-center mt-auto">
      <span className="text-gray-300 line-through text-[10px] md:text-xs">{oldPrice}</span>
      <span className="text-orange-600 font-bold text-xs md:text-sm">{price}</span>
    </div>
  </div>
);

export default DealsSection;