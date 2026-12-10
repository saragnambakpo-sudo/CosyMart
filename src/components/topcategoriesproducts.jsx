import React from 'react'
import { Star, ShoppingCart, Heart, Eye, RefreshCw } from 'lucide-react'

const TopCategoriesProducts = () => {
    const otherCategories = ["Head Phone", "Smart Watch", "MacBook Pro", "Wireless Speaker", "Security Cameras"];

    return (
        <section className="w-full py-16 bg-[#f8f8f8]">
            <div className="max-w-[1440px] mx-auto px-12">
                
                {/* HEADER */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-10">
                    <h2 className="text-3xl font-black text-cosyBlack pb-6">
                        Top Categories Products
                    </h2>
                    
                    <nav className="mt-6 md:mt-0 flex items-end">
                        <div className="relative pb-6 px-6 text-sm font-bold text-cosyYellow cursor-pointer">
                            All Products
                            <span className="absolute bottom-[-2px] left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-cosyYellow" />
                        </div>

                        <ul className="flex text-sm font-bold text-gray-400 border-b-2 border-gray-200">
                            {otherCategories.map((cat, index) => (
                                <li 
                                    key={index} 
                                    className="relative cursor-pointer pb-6 mx-4 transition-all duration-300 mb-[-2px] hover:text-cosyBlack group"
                                >
                                    {cat}
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gray-400 transition-all duration-300 group-hover:w-1/2" />
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                {/* GRILLE DE PRODUITS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <ProductItem badge="On Sale" image="/montre3.png" category="Gadgets" name="Amazfit Gts-2 Cheetah Round Smart Watch" oldPrice="95.00" price="55.00" />
                    <ProductItem badge="On Sale" image="/amazfit.png" category="Gadgets" name="Amazfit Gts-2 Cheetah Round Smart Watch" oldPrice="95.00" price="55.00" />
                    <ProductItem badge="On Sale" image="/montre4.png" category="Gadgets" name="Amazfit Gts-2 Cheetah Round Smart Watch" oldPrice="95.00" price="55.00" />
                    <ProductItem image="/ama.png" category="Gadgets" name="Amazfit Gts-2 Cheetah Round Smart Watch" oldPrice="95.00" price="55.00" />
                    <ProductItem badge="On Sale" image="/montre2.png" category="Gadgets" name="Amazfit Gts-2 Cheetah Round Smart Watch" oldPrice="95.00" price="55.00" />
                    <ProductItem image="/amazfit_gits.png" category="Gadgets" name="Amazfit Gts-2 Cheetah Round Smart Watch" oldPrice="95.00" price="55.00" />
                    <ProductItem badge="On Sale" image="/to.png" category="Gadgets" name="Amazfit Gts-2 Cheetah Round Smart Watch" oldPrice="95.00" price="55.00" />
                    <ProductItem image="/montre1.png" category="Gadgets" name="Amazfit Gts-2 Cheetah Round Smart Watch" oldPrice="95.00" price="55.00" />
                </div>
            </div>
        </section>
    )
}

const ProductItem = ({ badge, image, category, name, oldPrice, price }) => (
    <div className="bg-white rounded-2xl p-4 border border-gray-50 flex flex-col group relative hover:shadow-2xl transition-all duration-500">
        {badge && (
            <span className="absolute top-4 left-4 bg-orange-600 text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase z-10">
                {badge}
            </span>
        )}

        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 translate-x-2 group-hover:translate-x-0">
            <button className="p-2 bg-white rounded-lg shadow-md hover:bg-cosyYellow transition-colors border border-gray-100"><RefreshCw size={14}/></button>
            <button className="p-2 bg-cosyYellow rounded-lg shadow-md border border-cosyYellow text-cosyBlack"><Heart size={14} className="fill-current"/></button>
            <button className="p-2 bg-white rounded-lg shadow-md hover:bg-cosyYellow transition-colors border border-gray-100"><Eye size={14}/></button>
        </div>

        <div className="h-52 flex items-center justify-center mb-6 overflow-hidden">
            <img src={image} alt={name} className="h-full object-contain group-hover:scale-110 transition-transform duration-500" />
        </div>

        <div className="flex flex-col flex-1">
            <span className="text-cosyYellow text-[11px] font-bold uppercase tracking-wider mb-1">{category}</span>
            <h4 className="text-[14px] font-bold text-cosyBlack leading-tight mb-2 line-clamp-2 h-10 group-hover:text-cosyYellow transition-colors">
                {name}
            </h4>
            
            <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className={i < 4 ? "fill-cosyYellow text-cosyYellow" : "fill-gray-200 text-gray-200"} />
                ))}
                <span className="text-[10px] text-gray-400 ml-1 font-semibold">135k Reviews</span>
            </div>

            {/* BAS DE CARTE CORRIGÉ */}
            <div className="flex items-center justify-between mt-auto border-t border-gray-50 pt-4 relative min-h-[60px]">
                <div className="flex flex-col transition-opacity duration-300">
                    <span className="text-gray-300 line-through text-xs font-bold">${oldPrice}</span>
                    <span className="text-red-500 font-black text-base">${price}</span>
                </div>

                {/* Bouton Add to Cart  */}
                <button className="flex items-center justify-center border-2 border-cosyBlack bg-white text-cosyBlack h-10 rounded-lg transition-all duration-300 overflow-hidden w-10 px-2 gap-2 hover:bg-cosyYellow hover:border-cosyYellow group-hover:w-[130px]">
                    <span className="text-[11px] font-black uppercase max-w-0 transition-all duration-300 group-hover:max-w-[100px] overflow-hidden whitespace-nowrap">
                        Add to Cart
                    </span>
                    <ShoppingCart size={16} className="flex-shrink-0" />
                </button>
            </div>
        </div>
    </div>
)

export default TopCategoriesProducts;