'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';

const originalSlides = [
  { id: 1, src: '/images/hero-slide-1.webp', alt: 'Hero Slide 1' },
  { id: 2, src: '/images/hero-slide-2.webp', alt: 'Hero Slide 2' },
];

export default function HeroSlider() {
  // Clone first and last slide for seamless loop
  const slides = [
    originalSlides[originalSlides.length - 1],
    ...originalSlides,
    originalSlides[0],
  ];

  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleNext = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (isHovered) return; // Don't auto-slide if hovered

    timerRef.current = setInterval(() => {
      handleNext();
    }, 5000);
  }, [isHovered, handleNext]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const handleTransitionEnd = () => {
    setIsTransitioning(false);

    // Snap logic: If we reached a clone, jump to the real slide instantly
    if (currentIndex >= slides.length - 1) {
      setCurrentIndex(1);
    } else if (currentIndex <= 0) {
      setCurrentIndex(slides.length - 2);
    }
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  };

  const manualNext = () => {
    if (isTransitioning) return;
    handleNext();
    startTimer(); // Reset timer
  };

  const manualPrev = () => {
    if (isTransitioning) return;
    handlePrev();
    startTimer(); // Reset timer
  };

  const getRealIndex = (index: number) => {
    if (index === 0) return originalSlides.length - 1;
    if (index === slides.length - 1) return 0;
    return index - 1;
  };

  return (
    <div
      className="relative w-full h-[400px] lg:h-auto lg:aspect-video bg-gray-100 overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`w-full h-full flex ${isTransitioning ? 'transition-transform duration-700 ease-in-out' : ''}`}
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        onTransitionEnd={handleTransitionEnd}
      >
        {slides.map((slide, index) => (
          <div key={index} className="min-w-full h-full relative">
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={index === 1}
            />
          </div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={manualPrev}
        className="absolute top-1/2 left-4 -translate-y-1/2 text-white hover:text-[#bf0000] transition-all z-20 bg-black/50 hover:bg-white p-3 rounded-full opacity-100 cursor-pointer"
        aria-label="Previous slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 md:w-8 md:h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      {/* Right Arrow */}
      <button
        onClick={manualNext}
        className="absolute top-1/2 right-4 -translate-y-1/2 text-white hover:text-[#bf0000] transition-all z-20 bg-black/50 hover:bg-white p-3 rounded-full opacity-100 cursor-pointer"
        aria-label="Next slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 md:w-8 md:h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3 z-10">
        {originalSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (isTransitioning) return;
              setIsTransitioning(true);
              setCurrentIndex(index + 1);
              startTimer();
            }}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${getRealIndex(currentIndex) === index ? 'bg-[#bf0000] w-8' : 'bg-white hover:bg-white/80'
              }`}
          />
        ))}
      </div>
    </div>
  );
}
