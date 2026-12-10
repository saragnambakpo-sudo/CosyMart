import React from 'react'
import { X, ShoppingBag, Trash2 } from 'lucide-react'

const CartDrawer = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex justify-end">

      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      {/* Le panneau du panier */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* HEADER DU PANIER */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-cosyYellow" />
            <h2 className="text-xl font-bold text-cosyBlack">Your Cart (03)</h2>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
          >
            <X size={24} />
          </button>
        </div>

        {/* LISTE DES PRODUITS (Zone scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          <div className="flex gap-4 border-b border-gray-50 pb-4">
            <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
              <img src="/api/placeholder/80/80" alt="Product" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800 text-sm">Smart Watch Series 7</h3>
              <p className="text-cosyYellow font-bold mt-1">$290.00</p>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center border rounded-sm">
                  <button className="px-2 py-1 hover:bg-gray-100">-</button>
                  <span className="px-3 py-1 text-sm border-x">1</span>
                  <button className="px-2 py-1 hover:bg-gray-100">+</button>
                </div>
                <button className="text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
      
        </div>

        {/* FOOTER DU PANIER (Total et Checkout) */}
        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600 font-medium">Subtotal:</span>
            <span className="text-xl font-bold text-cosyBlack">$290.00</span>
          </div>
          <p className="text-[11px] text-gray-400 mb-6">
            Shipping, taxes, and discounts codes are calculated at checkout.
          </p>
          <div className="space-y-3">
            <button className="w-full bg-cosyBlack text-white py-4 rounded-md font-bold hover:bg-gray-800 transition-all uppercase text-sm tracking-wider">
              Proceed to Checkout
            </button>
            <button 
              onClick={onClose}
              className="w-full text-center text-sm font-bold text-gray-500 hover:text-cosyBlack transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default CartDrawer