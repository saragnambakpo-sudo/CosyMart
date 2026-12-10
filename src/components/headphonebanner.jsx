import React from 'react'

const HeadphoneBanner = () => {
    return (
        <section className="w-full py-10 md:py-20 bg-white">
            <div className="max-w-[1440px] mx-auto px-4 md:px-12">
                
                {/* --- CONTENEUR PRINCIPAL --- */}
                <div className="relative w-full h-auto min-h-[500px] md:h-[480px] rounded-2xl overflow-hidden shadow-xl bg-black flex flex-col md:block"
                    style={{
                        backgroundImage: "url('/fond.jpeg')", 
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    
                    {/* --- ZONE JAUNE --- */}
                    <div className="absolute inset-0 h-full w-full bg-cosyYellow z-10 md:block hidden"
                        style={{
                            clipPath: 'polygon(0 0, 320px 0, 490px 100%, 0 100%)'
                        }}
                    >
                        <div className="absolute top-0 right-0 h-full w-full bg-white/10 skew-x-[-15deg] origin-top"></div>
                    </div>
                    
                    <div className="absolute top-0 left-0 w-full h-[50%] bg-cosyYellow z-10 md:hidden"></div>

                    {/* --- CONTENU --- */}
                    <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 h-full items-center px-6 py-12 md:py-0">
                        
                        {/* Côté Gauche : Images */}
                        <div className="flex justify-center md:-translate-x-[40px] md:translate-y-6 drop-shadow-3xl mb-10 md:mb-0">
                            <img 
                                src="/o.png" 
                                alt="Headphone" 
                                className="h-[200px] sm:h-[250px] -ml-14 md:h-[340px] object-contain drop-shadow-3xl md:translate-x-[200px]"
                            />
                            <img src="/ne.png" alt="" 
                                className='h-[200px] sm:h-[280px] ml-2 md:h-[340px] object-contain drop-shadow-3xl md:translate-x-[190px] md:ml-0'
                            />
                        </div>

                        {/* Côté Droit : Le Texte */}
                        <div className="pl-0 md:pl-32 flex flex-col gap-6 items-center md:items-start text-center md:text-left">
                            <div className="flex flex-col gap-2">
                                <span className="text-cosyYellow md:text-cosyYellow font-bold text-xs md:text-sm uppercase tracking-widest flex items-center justify-center md:justify-start gap-2">
                                    <span className="w-8 h-[2px] bg-cosyYellow hidden md:block"></span> 
                                    <span className="text-black md:text-cosyYellow">Quality products</span>
                                </span>
                                <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-black leading-tight">
                                    Shopping the way<br /> You like it
                                </h2>
                            </div>

                            <button className="bg-cosyYellow text-cosyBlack px-8 md:px-10 py-3 md:py-4 w-fit rounded-lg font-black uppercase text-[12px] md:text-[13px] hover:bg-white transition-all active:scale-95 shadow-md">
                               <a href="#shop">Shop Now</a>
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default HeadphoneBanner;