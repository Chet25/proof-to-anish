import React from 'react';
import Image from 'next/image';

interface ProductCardProps {
  title: string;
  image: string;
  onContactClick: () => void;
}

export default function ProductCard({ title, image, onContactClick }: ProductCardProps) {
  return (
    <div className="relative group h-80 min-w-[300px] md:min-w-[350px] bg-gray-900 border-b-[6px] border-[#bf0000] overflow-hidden select-none shrink-0">
       {/* Image Container */}
       <div className="absolute inset-0 w-full h-full">
          <Image 
              src={image} 
              alt={title} 
              fill 
              className="object-cover opacity-70 group-hover:opacity-40 transition-opacity duration-500 draggable-none"
              draggable={false}
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent transition-all"></div>
       </div>
       
       {/* Hover Buttons Overlay */}
       <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center gap-4 z-30 p-6 bg-black/60 backdrop-blur-[2px]">
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex flex-col gap-3 w-full max-w-[240px]">
            <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onContactClick();
                }}
                className="w-full bg-[#bf0000] text-white font-bold py-3 px-6 rounded-full uppercase text-sm tracking-wider hover:bg-red-700 transition-all transform hover:-translate-y-1 shadow-[0_4px_14px_0_rgba(191,0,0,0.39)] flex items-center justify-center gap-2 cursor-pointer"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                Enquire Now
            </button>
            <button 
                className="w-full bg-transparent border-2 border-white text-white font-bold py-3 px-6 rounded-full uppercase text-sm tracking-wider hover:bg-white hover:text-black transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                View Details
            </button>
          </div>
       </div>
       
       {/* Text Overlay - Hidden on hover to reduce clutter, or keep it if preferred */}
       <div className="absolute bottom-0 left-0 w-full p-6 z-20 transition-opacity duration-300 group-hover:opacity-0">
          <h3 className="text-2xl font-bold leading-tight text-white drop-shadow-md">{title}</h3>
       </div>
    </div>
  );
}
