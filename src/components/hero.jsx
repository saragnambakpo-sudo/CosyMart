import React from 'react'
import { Truck, UserCheck, ShieldCheck } from 'lucide-react'

const Hero = () => {
  return (
    <section className="w-full py-6 md:py-10 bg-[#F9F9F9]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-12">
        
        {/* Grille principale  */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* BANNIÈRE OFFRE SPÉCIALE  */}
          <div className="lg:col-span-5 bg-[#FFF8EE] rounded-xl p-6 md:p-8 flex items-center justify-between relative min-h-[220px] md:h-[250px] shadow-sm border border-orange-50 overflow-hidden">
            <div className="z-10 w-2/3 lg:w-auto">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-8 h-[1.5px] bg-cosyYellow"></span>
                <span className="text-xs md:text-sm font-medium italic text-gray-600">Special Offer</span>
              </div>
              <h3 className="text-2xl md:text-4xl font-black text-cosyBlack mb-1">Home Pod Mini</h3>
              <p className="text-gray-500 text-[10px] md:text-sm mb-4 md:mb-6">
                Best Dresses Discount <span className="text-orange-500 font-bold">40% OFF</span>
              </p>
              <button className="bg-cosyBlack text-white px-5 py-2 md:py-2.5 rounded-md text-xs md:text-sm font-bold hover:bg-gray-800 transition-all">
                <a href="#shop">Shop Now</a>
              </button>
            </div>
            
            <div className="relative h-full flex items-center">
              <img src="/pod_mini.png" alt="HomePod" className="h-32 md:h-44 object-contain z-10" />
              <div className="absolute top-18 -ml-5 md:bottom-6 -left-4 md:-left-6 bg-[#FF4500] text-white w-10 h-10 md:w-14 md:h-14 rounded-full flex flex-col items-center justify-center font-bold text-[8px] md:text-[10px] leading-tight shadow-lg -rotate-12 border-2 border-white z-20">
                <span>40%</span>
                <span>OFF</span>
              </div>
            </div>
          </div>

          {/* SECTION DES 3 SERVICES  */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
            <ServiceCard 
              iconPath="/quick_response.png" 
              title="Quick Response" 
              desc="Technologies to processes, B2C E-Commerce computer science Our responsibility."
            />
            <ServiceCard 
              iconPath="/customer.png" 
              title="Customer Value" 
              desc="As business owners, you know there's no shortage of manual AI-powered features."
            />
            <ServiceCard 
              iconPath="/guarantee.png" 
              title="Money Guarantee" 
              desc="In the past, this was a manual it's sped up considerably, with generated product."
            />
          </div>

        </div>
      </div>
    </section>
  )
}

const ServiceCard = ({ iconPath, title, desc }) => (
  <div className="bg-white rounded-xl p-6 flex flex-col items-center text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="mb-4 md:mb-6 h-12 md:h-16 flex items-center justify-center">
      <img src={iconPath} alt={title} className="h-full object-contain" />
    </div>
    <h4 className="font-bold text-cosyBlack mb-2 md:mb-4 text-[14px] md:text-[15px]">{title}</h4>
    <p className="text-gray-400 text-[11px] md:text-[12px] leading-relaxed px-2">
      {desc}
    </p>
  </div>
)

export default Hero