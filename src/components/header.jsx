import React, { useState } from 'react'
import '../index.css'
import { Mail, MapPin, AlarmClock, Search, ShoppingBag, Heart, Menu, X } from 'lucide-react'

const NavbarHeader = ({ onOpenCart }) => { 
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="w-full bg-white shadow-sm sticky top-0 z-50">
            {/* --- TOP BAR --- */}
            <div className="hidden lg:block border-b border-gray-100 bg-gray-50/50">
                <div className="max-w-[1440px] mx-auto px-12 py-2 flex justify-between items-center text-[12px] text-gray-500">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <MapPin size={12} className="text-cosyYellow" />
                            <span>680 Olive Street Mccomb, NY</span>
                        </div>
                        <div className="flex items-center gap-2 border-l pl-6">
                            <Mail size={12} className="text-cosyYellow" />
                            <span>cosymart@gmail.com</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-start gap-2 ">
                            <AlarmClock size={12} className="text-cosyYellow" />
                            <span>Open Time - 9:00 AM to 10:00 PM</span>
                        </div>
                        <div className="flex gap-3 font-medium border-l pl-6">
                            <a href="#blog" className="hover:text-cosyYellow transition-colors">Log In</a>
                            <span className="text-gray-300">|</span>
                            <a href="#blog" className="hover:text-cosyYellow transition-colors">Register</a>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- MAIN NAVBAR --- */}
            <div className="max-w-[1440px] mx-auto px-4 md:px-12">
                <div className="flex items-center justify-between lg:items-stretch">
                    
                    {/* NAVIGATION GAUCHE */}
                    <nav className="hidden lg:flex flex-1 items-center">
                        <ul className="flex items-center gap-8 text-[15px] font-bold text-gray-700">
                            <li className="text-cosyYellow border-b-2 border-cosyYellow pb-1"><a href="#home">Home+</a></li>
                            <li className="hover:text-cosyYellow transition-colors"><a href="#shop">Shop+</a></li>
                            <li className="hover:text-cosyYellow transition-colors"><a href="#collections">Collections+</a></li>
                        </ul>
                    </nav>

                    {/* LOGO CENTRAL */}
                    <div className="flex items-center justify-center">
                        <div className="bg-cosyYellow flex px-4 py-2 items-center justify-center min-w-[140px] lg:min-w-[200px]">
                            <img src="/logo_noir.png" alt="Logo" className="" />
                            <span className="  text-lg lg:text-2xl font-black text-cosyBlack uppercase tracking-tighter mx-2">
                                CosyMart
                            </span>
                        </div>
                    </div>

                    {/* NAVIGATION DROITE + ICONS */}
                    <div className="flex-1 flex items-center justify-end lg:justify-between lg:pl-10">
                        <nav className="hidden lg:block">
                            <ul className="flex items-center gap-8 text-[15px] font-bold text-gray-700">
                                <li className="hover:text-cosyYellow transition-colors"><a href="#accessories">Accessories</a></li>
                                <li className="hover:text-cosyYellow transition-colors"><a href="#blog">Page+</a></li>
                                <li className="hover:text-cosyYellow transition-colors"><a href="#contact">Contact</a></li>
                            </ul>
                        </nav>
                        
                        <div className="flex items-center gap-2 md:gap-3">
                            <button className="hidden sm:flex w-9 h-9 md:w-10 md:h-10 items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 transition-all">
                                <Search size={18} className="text-gray-700" />

                            </button>
                            
                            {/* LE SAC (SHOPPING BAG) */}
                            <div 
                                onClick={onOpenCart} 
                                className="relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full border border-gray-100 bg-white cursor-pointer group hover:border-cosyYellow transition-all"
                            >
                                <ShoppingBag size={18} className="text-cosyBlack group-hover:text-cosyYellow" />
                                <span className="absolute -top-1 -right-1 bg-cosyYellow text-cosyBlack text-[10px] font-bold w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center shadow-sm">
                                    03
                                </span>
                            </div>

                            <div className="relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-cosyBlack cursor-pointer group hover:bg-gray-800 transition-all">
                                <Heart size={18} className="text-white group-hover:text-cosyYellow" />
                                <span className="absolute -top-1 -right-1 bg-cosyYellow text-cosyBlack text-[10px] font-bold w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center shadow-sm">
                                    05
                                </span>
                            </div>

                            <button 
                                className="lg:hidden ml-2 p-2 text-cosyBlack"
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                            >
                                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- MOBILE DRAWER --- */}
            {isMenuOpen && (
                <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-xl animate-in slide-in-from-top duration-300">
                    <ul className="flex flex-col p-6 gap-4 font-bold text-gray-700">
                        <li className="text-cosyYellow"><a href="#home" onClick={closeMenu}>Home</a></li>
                        <li className="border-b pb-2"><a href="#shop" onClick={closeMenu}>Shop</a></li>
                        <li className="border-b pb-2"><a href="#collections" onClick={closeMenu}>Collections</a></li>
                        <li className="border-b pb-2"><a href="#accessories" onClick={closeMenu}>Accessories</a></li>
                        <li><a href="#contact" onClick={closeMenu}>Contact US</a></li>
                        <li className="mt-4 flex gap-4">
                            <a href="#blog" onClick={closeMenu} className="bg-cosyYellow text-cosyBlack px-6 py-2 rounded-md text-sm text-center flex-1">Login</a>
                            <a href="#blog" onClick={closeMenu} className="border border-gray-200 px-6 py-2 rounded-md text-sm text-center flex-1">Register</a>
                        </li>
                    </ul>
                </div>
            )}
        </header>
    )
}

export default NavbarHeader;