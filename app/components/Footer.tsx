'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const products = [
   "Server Network Rack", "Network Rack", "Telecom Rack",
   "CCTV Surveillance Rack", "DVR/NVR Rack", "Table Rack",
   "Data Center Rack", "Two Post Open Rack", "Cable Rack",
   "Customize Rack", "Four Post Open Rack", "IP Rated Outdoor Racks",
   "Horizontal Power Distribution Units", "Vertical Power Distribution Units", "Cable Management Solution",
   "juncation Box", "Fan Tray", "Patch Rack",
   "Digital Podium", "Keyboard Rotary Tray", "Power Cord",
   "Horizontal PDU IEC Socket", "Server and Network Rack", "Cable Management Solution",
   "Horizontal PDU 220V AC", "Modem Tray", "Telecom Cabinet",
   "IP Rated Outdoor Racks", "Four Post Open Rack", "Fixed Shelves",
   "Cantilever Tray 1U", "Two Post Open Rack", "Cantilever Tray 2U",
   "Blank Panels", "Vertical Power Distribution Unit", "Server Rack",
   "Rack Security", "PVC Cable Manager", "Support Angle"
];

const latestPosts = [
   {
      id: 1,
      title: "MTS Smart Rack – SMART Cooling & RACK Solutions for...",
      date: "27 August, 2025",
      image: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=200"
   },
   {
      id: 2,
      title: "Trustworthy Data Center as well as Server Rack solutions –...",
      date: "27 August, 2025",
      image: "https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&q=80&w=200"
   },
   {
      id: 3,
      title: "Revolutionizing IT Infrastructure: Choosing the Right Data Center Rack in...",
      date: "02 August, 2025",
      image: "https://images.unsplash.com/photo-1563770095-5150c734c30d?auto=format&fit=crop&q=80&w=200"
   },
   {
      id: 4,
      title: "Redefining Modern Server Rooms with Smart Racks...",
      date: "02 August, 2025",
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=200"
   }
];

const cities = [
   "Noida", "Gurugram", "Jaipur", "Delhi", "Pune", "Mumbai", "Ahmedabad", "Bangalore", "Hyderabad", "Patna", "All Over India..."
];

export default function Footer() {
   return (
      <footer className=" text-white pt-20 pb-10 relative overflow-hidden"
      style={{ backgroundImage: "url('/images/footer-bg.png')" }}>


         <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-20">
               
               {/* Left Section: Products & Solutions */}
               <div className="lg:col-span-2">
                  <div className="mb-8">
                     <span className="text-[#bf0000] text-sm font-medium uppercase tracking-wider block mb-1">Quick Links</span>
                     <h2 className="text-3xl font-bold text-white uppercase">PRODUCTS & SOLUTIONS</h2>
                     <div className="h-1 w-24 bg-linear-to-r from-[#bf0000] to-transparent mt-4"></div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-3">
                     {products.map((product, index) => (
                        <Link 
                           key={index} 
                           href="#" 
                           className="text-gray-400 hover:text-[#bf0000] text-sm flex items-center gap-2 group transition-colors"
                        >
                           <span className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-[#bf0000] transition-colors"></span>
                           {product}
                        </Link>
                     ))}
                  </div>
               </div>

               {/* Right Section: Latest Posts */}
               <div className="lg:col-span-1">
                  <div className="mb-8">
                     <span className="text-[#bf0000] text-sm font-medium uppercase tracking-wider block mb-1">Our Blog/Post</span>
                     <h2 className="text-3xl font-bold text-white uppercase">LATEST POST</h2>
                     <div className="h-1 w-24 bg-linearx-to-r from-[#bf0000] to-transparent mt-4"></div>
                  </div>

                  <div className="space-y-6">
                     {latestPosts.map((post) => (
                        <Link key={post.id} href="#" className="flex gap-4 group">
                           <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden border border-white/10">
                              <Image
                                 src={post.image}
                                 alt={post.title}
                                 fill
                                 className="object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                           </div>
                           <div>
                              <span className="text-[#bf0000] text-xs font-medium block mb-1">{post.date}</span>
                              <h4 className="text-white font-bold leading-snug group-hover:text-[#bf0000] transition-colors line-clamp-3">
                                 {post.title}
                              </h4>
                           </div>
                        </Link>
                     ))}
                  </div>
               </div>
            </div>

            {/* Supply Networks Section */}
            <div className="border-t border-white/10 pt-10 text-center">
               <h3 className="text-2xl font-bold text-white mb-6">Our Supply Networks All Over India</h3>
               <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-gray-400 text-sm">
                  {cities.map((city, index) => (
                     <span key={index} className="hover:text-white transition-colors cursor-pointer">{city}</span>
                  ))}
               </div>
            </div>
            
            {/* Bottom Bar */}
            <div className="border-t border-white/10 mt-10 pt-6 text-center text-gray-500 text-xs">
               <p>MTS - Copyright 2024. Developed by SEO India</p>
            </div>
         </div>
      </footer>
   );
}
