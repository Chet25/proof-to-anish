'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

const originalSlides = [
  {
    id: 1,
    src: '/images/hero-slide.webp',
    alt: 'Hero Slide 1',
  },
  {
    id: 2,
    src: '/images/hero-slide.webp',
    alt: 'Hero Slide 2',
  },
  {
    id: 3,
    src: '/images/hero-slide.webp',
    alt: 'Hero Slide 3',
  },
];

export default function HeroSlider() {
  // We add the last slide to the beginning and the first slide to the end for seamless looping
  const extendedSlides = [
    originalSlides[originalSlides.length - 1],
    ...originalSlides,
    originalSlides[0],
  ];

  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoPlay = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      handleNext();
    }, 5000);
  };

  useEffect(() => {
    startAutoPlay();
    return () => {
        if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleTransitionEnd = () => {
    setIsTransitioning(false);
    // Snap to the real slide if we reached a clone
    if (currentIndex === 0) {
      setCurrentIndex(originalSlides.length);
    } else if (currentIndex === extendedSlides.length - 1) {
      setCurrentIndex(1);
    }
  };

  const handleNext = () => {
    if (isTransitioning) return; // Prevent rapid clicking issues
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
    startAutoPlay(); // Reset timer on interaction
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
    startAutoPlay();
  };

  // Helper to get the "real" active index for dots (0-based)
  const getRealIndex = () => {
    if (currentIndex === 0) return originalSlides.length - 1;
    if (currentIndex === extendedSlides.length - 1) return 0;
    return currentIndex - 1;
  };

  return (
    // Adjust height calculation as needed based on actual header height. 
    // Using ~130px as estimate for header (top bar + nav).
    <div className="relative w-full h-[calc(100vh-130px)] bg-gray-100 overflow-hidden group">
      <div
        className={`w-full h-full flex ${isTransitioning ? 'transition-transform duration-700 ease-in-out' : ''}`}
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        onTransitionEnd={handleTransitionEnd}
      >
        {extendedSlides.map((slide, index) => (
            <div key={index} className="min-w-full h-full relative">
                <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    className="object-cover"
                    priority={index === 1} // Prioritize the first real slide
                />
            </div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={handlePrev}
        className="hidden group-hover:block absolute top-1/2 left-5 -translate-y-1/2 text-white hover:text-[#bf0000] transition-colors z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      {/* Right Arrow */}
      <button
        onClick={handleNext}
        className="hidden group-hover:block absolute top-1/2 right-5 -translate-y-1/2 text-white hover:text-[#bf0000] transition-colors z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {originalSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
                if (isTransitioning) return;
                setIsTransitioning(true);
                setCurrentIndex(index + 1);
                startAutoPlay();
            }}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
              getRealIndex() === index ? 'bg-[#bf0000] w-8' : 'bg-white hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
