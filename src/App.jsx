import React, { useState } from 'react' 
import NavbarHeader from './components/header'
import NextHeader from './components/nextheader'
import Hero from './components/hero'
import DealsSection from './components/dealsSection'
import FeaturedCategories from './components/featuredCategories'
import PromoSection from './components/promosection'
import TopCategoriesProducts from './components/topcategoriesproducts'
import HeadphoneBanner from './components/headphonebanner'
import FeaturedProducts from './components/featuredproducts'
import BlogSection from './components/blogsection'
import BlogCard  from './components/blogcard'
import Footer from './components/footer'
import CartDrawer from './components/cartdrawer' 

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-white">

       <NavbarHeader onOpenCart={() => setIsCartOpen(true)} />
       
       <NextHeader />
       
       {isCartOpen && <CartDrawer onClose={() => setIsCartOpen(false)} />}

       <div id="home">
         <Hero/>
       </div>

       <div id="accessories">
         <DealsSection/>
       </div>

       <div id="collections">
         <FeaturedCategories/>
       </div>

       <PromoSection/>

       <div id="shop">
         <TopCategoriesProducts onOpenCart={() => setIsCartOpen(true)} />
       </div>

       <HeadphoneBanner/>
       
       <FeaturedProducts onOpenCart={() => setIsCartOpen(true)} />
       
       <BlogSection/>

       <div id="blog">
         <BlogCard/>
       </div>

       <div id="contact">
         <Footer/>
       </div>
    </div>
  )
}

export default App