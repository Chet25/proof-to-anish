'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLeadMagnet } from '../providers';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openPopup } = useLeadMagnet();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="w-full font-sans sticky top-0 z-50">
      {/* Top Bar - Hidden on mobile, visible on md+ */}
      <div className="hidden lg:flex bg-[#bf0000] text-white text-sm py-2 px-4 md:px-12 flex-col md:flex-row justify-center items-center gap-4 transition-all duration-300">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="flex items-center gap-2">
            {/* Phone Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
              <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.49-5.17-3.83-6.66-6.66l1.97-1.57c.28-.28.36-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3.25 3 3.9 3 4.7c0 8.61 6.96 15.57 15.57 15.57.8 0 1.45-.65 1.45-1.19V16.37c0-.55-.45-.99-.99-.99z" />
            </svg>
            <span>+91-9810030612</span>
          </div>
          <div className="flex items-center gap-2">
            {/* Mail Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            <a href="mailto:suresh@mtsinfo.net" className="hover:underline">suresh@mtsinfo.net</a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="flex items-center gap-2">
            {/* Clock Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
            </svg>
            <span>Mon - Sat: 9:30 am - 6:30 pm</span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {/* Facebook */}
            <a href="#" className="hover:opacity-80"><svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg></a>
            {/* Pinterest */}
            <a href="#" className="hover:opacity-80"><svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M12 2a10 10 0 00-3.16 19.49c-.16-.87-.05-1.89.08-2.75l.59-2.5s-.15-.3-.15-.74c0-1.44.84-2.52 1.88-2.52.89 0 1.32.67 1.32 1.47 0 .9-.57 2.24-.87 3.49-.25 1.04.52 1.89 1.55 1.89 1.86 0 3.12-2.37 3.12-5.18 0-2.13-1.53-3.74-4.34-3.74-3.16 0-5.01 2.36-5.01 4.8 0 .87.25 1.46.65 1.93.18.21.2.28.15.5-.05.23-.17.7-.2.79-.06.26-.26.31-.48.19-1.78-.83-2.61-3.03-2.61-4.87 0-3.63 3.05-6.97 8.78-6.97 4.6 0 7.63 3.33 7.63 6.89 0 3.78-2.1 6.83-5.45 6.83-1.09 0-2.11-.59-2.46-1.26l-.67 2.54c-.24.93-.89 2.09-1.33 2.8A9.98 9.98 0 0012 22a10 10 0 0010-10A10 10 0 0012 2z"></path></svg></a>
            {/* X (Twitter) */}
            <a href="#" className="hover:opacity-80"><svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg></a>
            {/* Instagram */}
            <a href="#" className="hover:opacity-80"><svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.069-4.85.069-3.204 0-3.584-.011-4.849-.069-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.948-.2-4.354-2.618-6.782-6.98-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"></path></svg></a>
            {/* Youtube */}
            <a href="#" className="hover:opacity-80"><svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg></a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className={`border-b transition-colors duration-300 ${isScrolled ? 'bg-white border-gray-100' : 'bg-[#bf0000] border-transparent'}`}>
        <div className="container mx-auto px-4 md:px-8 py-4 flex flex-row justify-between items-center gap-4">
          {/* Logo Section */}
          <div className="flex flex-col items-start">
            <Link href="/">
              <Image
                src="/images/ms-logo.png"
                alt="MTS Infonet"
                width={200}
                height={60}
                className={`transition-all duration-300 ${isScrolled ? '' : 'brightness-0 invert'}`}
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className={`hidden lg:flex flex-wrap justify-center gap-6 text-sm font-bold uppercase transition-colors duration-300 ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
            <Link href="/" className={`relative hover:text-[#bf0000] ${isScrolled ? '' : 'hover:text-gray-200'} after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:border-b-2 after:border-dotted after:border-current after:transition-all after:duration-300 hover:after:w-full`}>Home</Link>
            <Link href="#" className={`relative hover:text-[#bf0000] ${isScrolled ? '' : 'hover:text-gray-200'} after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:border-b-2 after:border-dotted after:border-current after:transition-all after:duration-300 hover:after:w-full`}>About Us</Link>
            
            <div className={`relative group flex items-center cursor-pointer hover:text-[#bf0000] ${isScrolled ? '' : 'hover:text-gray-200'}`}>
              <span className={`relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:border-b-2 after:border-dotted after:border-current after:transition-all after:duration-300 group-hover:after:w-full`}>Products</span>
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              
              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 pt-4 w-56 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 ease-in-out z-50">
                <div className="bg-white shadow-xl rounded-md py-2 border-t-4 border-[#bf0000] flex flex-col items-start text-left">
                  <Link href="#" className="w-full px-4 py-3 text-gray-800 hover:bg-gray-50 hover:text-[#bf0000] text-sm transition-colors border-b border-gray-100 last:border-0">
                    Server Racks
                  </Link>
                  <Link href="#" className="w-full px-4 py-3 text-gray-800 hover:bg-gray-50 hover:text-[#bf0000] text-sm transition-colors border-b border-gray-100 last:border-0">
                    Telecom Cabinets
                  </Link>
                  <Link href="#" className="w-full px-4 py-3 text-gray-800 hover:bg-gray-50 hover:text-[#bf0000] text-sm transition-colors">
                    Accessories
                  </Link>
                </div>
              </div>
            </div>
            
            <Link href="#" className={`relative hover:text-[#bf0000] ${isScrolled ? '' : 'hover:text-gray-200'} after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:border-b-2 after:border-dotted after:border-current after:transition-all after:duration-300 hover:after:w-full`}>Testimonials</Link>
            <Link href="#" className={`relative hover:text-[#bf0000] ${isScrolled ? '' : 'hover:text-gray-200'} after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:border-b-2 after:border-dotted after:border-current after:transition-all after:duration-300 hover:after:w-full`}>FAQ</Link>
            <Link href="#" className={`relative hover:text-[#bf0000] ${isScrolled ? '' : 'hover:text-gray-200'} after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:border-b-2 after:border-dotted after:border-current after:transition-all after:duration-300 hover:after:w-full`}>Blog</Link>
          </nav>

          {/* Desktop Contact Button */}
          <div className="hidden lg:block">
            <button 
              onClick={openPopup}
              className={`font-bold py-2 px-6 rounded text-sm uppercase transition-colors duration-300 cursor-pointer ${isScrolled ? 'bg-[#b01e1e] hover:bg-[#900000] text-white' : 'bg-white text-[#b01e1e] hover:bg-gray-100'}`}
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <button 
            className={`lg:hidden p-2 focus:outline-none cursor-pointer ${isScrolled ? 'text-gray-800' : 'text-white'}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-60 transition-transform duration-300 ease-in-out lg:hidden flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center p-4 border-b">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
              <Image
                src="/images/ms-logo.png"
                alt="MTS Infonet"
                width={150}
                height={45}
                className=""
              />
            </Link>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-gray-800 focus:outline-none cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
        </div>
        
        <nav className="flex flex-col items-center justify-center flex-1 gap-8 text-xl font-bold uppercase text-gray-800">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#bf0000]">Home</Link>
            <Link href="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#bf0000]">About Us</Link>
            <Link href="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#bf0000]">Products</Link>
            <Link href="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#bf0000]">Testimonials</Link>
            <Link href="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#bf0000]">FAQ</Link>
            <Link href="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#bf0000]">Blog</Link>
            
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                openPopup();
              }}
              className="mt-4 font-bold py-3 px-8 rounded text-sm uppercase bg-[#b01e1e] hover:bg-[#900000] text-white cursor-pointer"
            >
              Contact Us
            </button>
        </nav>
      </div>
    </header>
  );
}
