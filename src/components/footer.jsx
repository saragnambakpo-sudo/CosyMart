import React from 'react';
import { Phone, Mail, Clock, ArrowRight } from 'lucide-react';

//  la liste des images ici
const galleryImages = [
  "/public/desktop.jpeg",
  "/public/two_femal.jpeg",
  "/public/fleur.jpeg",
  "/public/happy_flower.jpeg",
  "/public/portrait.jpeg",
  "/public/montre_footer.jpeg"
];

const Footer = () => {
  return (
    <footer className="w-full bg-[#0A0A0A] text-gray-400 pt-20 pb-10 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        
        {/* SECTION PRINCIPALE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* COLONNE 1 : LOGO & CONTACT */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-cosyYellow rounded-lg flex items-center justify-center rotate-45">
                <div className="text-white font-black text-2xl -rotate-45">C</div>
              </div>
              <span className="text-white text-3xl font-bold tracking-tight">Cosy<span className="text-cosyYellow">Mart</span></span>
            </div>
            
            <p className="text-sm leading-relaxed max-w-xs">
              If you're in e-commerce, you already know the value of updates you're sending them.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-cosyYellow" />
                <span>+1 (800) 060-07-30</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-cosyYellow" />
                <span>cosymart@example.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="w-4 h-4 text-cosyYellow" />
                <span>Mon-Sat 10:00pm - 7:00pm</span>
              </div>
            </div>

            {/* Méthodes de paiement */}
            <div className="mt-4">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-12 h-[2px] bg-cosyYellow"></div>
                    <span className="text-white font-bold text-sm">We Accept</span>
                </div>
    
                <div className="flex gap-2">
                    <div className="bg-[#222] w-10 h-7 rounded flex items-center justify-center p-1 border border-gray-800">
                        <span className="text-white font-bold text-[10px]">VISA</span>
                    </div>

                    <div className="bg-[#222] w-10 h-7 rounded flex items-center justify-center p-1 border border-gray-800">
                        <img 
                            src="/public/mastercard pag sacola.png" 
                            alt="Mastercard" 
                            className="max-h-full max-w-full object-contain" 
                        />
                    </div>

                    <div className="bg-[#222] w-10 h-7 rounded flex items-center justify-center p-1 ">
                        <img 
                            src="/public/payo.jpeg" 
                            alt="Payoneer" 
                            className="max-h-full max-w-full object-contain"
                        />
                    </div>

                    <div className="bg-[#222] w-10 h-7 rounded flex items-center justify-center p-1 border border-gray-800">
                        <img 
                            src="/public/paypal.png" 
                            alt="Paypal" 
                            className="max-h-full max-w-full object-contain" 
                        />
                    </div>
                </div>
            </div>
          </div> 

          {/* COLONNE 2 : QUICK LINKS */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold relative pb-2 w-fit">
              Quick Links
              <div className="absolute bottom-0 left-0 w-8 h-[2px] bg-cosyYellow"></div>
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Delivery Information</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Brands</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Contact Us</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Site Map</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Products Return</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">FAQS</li>
            </ul>
          </div>

          {/* COLONNE 3 : COMPANY INFO */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold relative pb-2 w-fit">
              Company Information
              <div className="absolute bottom-0 left-0 w-8 h-[2px] bg-cosyYellow"></div>
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Store Location</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Order History</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Wish List</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Newsletter</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Specials</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Gift Certificates</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Affiliate</li>
              <li className="hover:text-cosyYellow cursor-pointer transition-colors">Blog Post</li>
            </ul>
          </div>

          {/* COLONNE 4 : GALLERY */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold relative pb-2 w-fit">
              CosyMart Gallery
              <div className="absolute bottom-0 left-0 w-8 h-[2px] bg-cosyYellow"></div>
            </h4>

            <div className="grid grid-cols-3 gap-2">
                {galleryImages.map((src, index) => (
                    <div key={index} className="aspect-square bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-cosyYellow transition-colors cursor-pointer group">
                        <img 
                            src={src} 
                            alt={`Gallery ${index + 1}`} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                    </div>
                ))}
            </div>
            <button className="flex items-center gap-2 text-cosyYellow font-bold text-sm hover:translate-x-2 transition-transform mt-2">
              More Gallery <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* BARRE DE COPYRIGHT */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© All rights reserved. Made by <span className="text-cosyYellow font-bold">itech themes</span></p>
          <div className="flex gap-8 text-white">
            <span className="hover:text-cosyYellow cursor-pointer">Support Center</span>
            <span className="hover:text-cosyYellow cursor-pointer">Term & Conditions</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;