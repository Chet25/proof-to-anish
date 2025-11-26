'use client';

import React, { useEffect, useRef, useState } from 'react';

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  watermark: string;
  className?: string;
  textColor?: 'white' | 'black';
}

export default function SectionHeading({
  subtitle,
  title,
  watermark,
  className = "",
  textColor = "white"
}: SectionHeadingProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Animate only once
        }
      },
      { threshold: 0.2 } // Trigger when 20% visible
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const colorClass = textColor === 'white' ? 'text-white' : 'text-gray-900';

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Watermark */}
      <span 
        className={`absolute top-0 -right-2 text-[120px] md:text-[180px] font-black text-transparent select-none pointer-events-none leading-none z-0 opacity-0 ${isVisible ? 'animate-fade-in-up delay-100' : ''}`}
        style={{ WebkitTextStroke: `1px ${textColor === 'white' ? '#333' : '#e5e7eb'}` }}
      >
        {watermark}
      </span>

      <div className="relative z-10 pt-8">
        <div className="relative flex items-stretch">
           {/* Red Vertical Block */}
          <div className={`w-6 h-auto bg-[#d20000] mr-2 shrink-0 opacity-0 origin-bottom ${isVisible ? 'animate-fade-in-right' : ''}`}></div>
          <div className={`flex flex-col justify-center ${colorClass}`}>
            <h3 className={`text-3xl font-medium mb-0 leading-none capitalize opacity-0 ${isVisible ? 'animate-fade-in-right delay-200' : ''}`}>{subtitle}</h3>
            <h2 className={`text-5xl font-bold leading-tight capitalize opacity-0 ${isVisible ? 'animate-fade-in-up delay-300' : ''}`}>{title}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}
