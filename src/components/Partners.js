'use client';

import Image from 'next/image';
import FadeInUp from './utils/FadeInUp';

export default function Partners({ partners = [] }) {
  
  const displayPartners = partners.length > 0 ? partners : [
    { id: 1, name: "Data Kosong", image: "/placeholder.jpg" }
  ];

  const getImageUrl = (path) => {
      if (!path) return "/placeholder.jpg";
      if (path.startsWith('http')) return path;
      return path;
  };

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <FadeInUp>
            <h3 className="text-lg font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                Dipercaya & Berkolaborasi Dengan
            </h3>
          </FadeInUp>
        </div>

        <FadeInUp delay={0.2}>
            <div className="relative">
                {/* Gradient Fade Effect */}
                <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-gray-50 dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-gray-50 dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>
                
                {/* Scroll Area */}
                <div className="flex overflow-x-auto pb-6 scrollbar-hide gap-6 md:gap-8 px-4 snap-x">
                    {displayPartners.map((partner, index) => (
                    <div 
                        key={partner.id || index} 
                        className="flex-shrink-0 w-40 md:w-48 group snap-center flex flex-col items-center" 
                    >
                        {/* Box Logo */}
                        <div className="w-full aspect-[3/2] flex items-center justify-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:border-green-200 dark:hover:border-green-900 transition-all duration-300 relative mb-3">
                            <Image 
                                src={getImageUrl(partner.image || partner.src)} 
                                alt={partner.name} 
                                fill
                                sizes="(max-width: 768px) 160px, 192px"
                                className="object-contain p-2 transition-all duration-500 transform group-hover:scale-110 cursor-pointer"
                                title={partner.name}
                            />
                        </div>
                        
                        {/* Nama Partner (Permintaan Client) */}
                        <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 text-center opacity-80 group-hover:opacity-100 group-hover:text-primary transition-all">
                            {partner.name}
                        </p>
                    </div>
                    ))}
                </div>
            </div>
        </FadeInUp>

      </div>
    </section>
  );
}