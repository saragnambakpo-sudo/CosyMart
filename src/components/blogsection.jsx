import React from 'react';

const BlogCard = ({ image, category, dateDay, dateMonth, title, authorImage, authorName }) => (
  <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group cursor-pointer h-full">
    
    {/* ZONE IMAGE  */}
    <div className="relative w-full h-[240px] shrink-0">
      
      <div className="w-full h-full rounded-t-2xl overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
      </div>

      {/* BADGE DE DATE */}
      <div className="absolute -top-4 right-6 bg-[#1A1A1A] text-white p-2 rounded-xl flex flex-col items-center justify-center text-center shadow-lg z-30 min-w-[55px] border-2 border-white">
          <span className="text-[10px] font-bold uppercase tracking-tighter">{dateMonth}</span>
          <span className="text-xl font-black leading-none">{dateDay}</span>
      </div>
    </div>

    {/* ZONE CONTENU */}
    <div className="p-6 md:p-8 flex-1 flex flex-col">
      {/* Catégorie */}
      <span className="bg-gray-50 text-[#1A1A1A] font-bold text-[10px] uppercase px-4 py-2 w-fit rounded-full border border-gray-100 mb-4 tracking-wider">
        {category}
      </span>

      {/* Titre  */}
      <h4 className="text-lg md:text-xl font-bold text-[#1A1A1A] leading-snug group-hover:text-orange-500 transition-colors mb-4 line-clamp-2">
        {title}
      </h4>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-6">
        If you're in e-commerce, you already know the value of online SMS marketing...
      </p>

      {/* FOOTER */}
      <div className="mt-auto">
        <div className="h-[1px] w-full bg-gray-100 mb-5"></div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={authorImage} 
              alt={authorName} 
              className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover border border-white shadow-sm" 
            />
            <span className="font-bold text-gray-700 text-[10px] md:text-xs">{authorName}</span>
          </div>
          <span className="text-gray-400 text-[10px] md:text-[11px] font-medium">12 Comments</span>
        </div>
      </div>
    </div>
  </div>
);

// --- 2. COMPOSANT BlogSection ---
const BlogSection = () => {
  return (
    <section className="w-full py-10 md:py-16 bg-[#f8f8f8]">

      <div className="max-w-[1440px] mx-auto px-4 md:px-12">
        
        {/* Grille : 1 colonne (mobile), 2 (tablette), 3 (desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 pt-5 md:pt-10">
          
          <BlogCard 
            image="/public/coupon_saving.jpeg" 
            category="Sound system"
            dateDay="27"
            dateMonth="OCT"
            title="Practices to Provide Excellent Customer Service"
            authorImage="/public/femme1.jpg" 
            authorName="Leslie Alexander"
          />

          <BlogCard 
            image="/public/Experienced Electricians .jpeg"
            category="Electronics"
            dateDay="27"
            dateMonth="OCT"
            title="The Best Loyalty Programs Tips and 11 Examples"
            authorImage="/public/homme.jpg" 
            authorName="Dominica Militant"
          />

          <BlogCard 
            image="/public/mum.jpeg"
            category="Electronics"
            dateDay="27"
            dateMonth="OCT"
            title="The Ultimate Guide to Effective E-commerce Testing"
            authorImage="/public/Governor Johnson.jpeg" 
            authorName="Jenny Wilson"
          />

        </div>
      </div>
    </section>
  );
};

export default BlogSection;