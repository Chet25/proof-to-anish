'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLeadMagnet } from '../providers';

const services = [
   {
      id: 'server-rack',
      title: 'Server and Network Rack',
      description: 'Our server and network racks are designed to optimize airflow, cable management, and security for your critical IT infrastructure. Built with high-grade steel and precision engineering to support heavy equipment loads while maintaining easy accessibility.',
      image: 'https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=1000'
   },
   {
      id: 'cctv',
      title: 'CCTV Surveillance Rack',
      description: 'Secure and organize your surveillance equipment with our specialized CCTV racks. Designed for easy access and maximum ventilation to ensure continuous operation of DVRs/NVRs and monitors.',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1000'
   },
   {
      id: 'outdoor',
      title: 'IP Rated Outdoor Racks',
      description: 'Rugged outdoor cabinets rated for IP55/IP65 protection. Protect your equipment from dust, water, and extreme weather conditions with our durable, weather-resistant solutions tailored for field deployments.',
      image: 'https://images.unsplash.com/photo-1563770095-5150c734c30d?auto=format&fit=crop&q=80&w=1000'
   },
   {
      id: 'telecom',
      title: 'Telecom Cabinet',
      description: 'High-density telecom cabinets for efficient cable management and equipment housing. Perfect for data centers and telecommunication exchanges, offering superior protection and organization.',
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1000'
   }
];

export default function ServiceTabs() {
   const [activeTab, setActiveTab] = useState(0);
   const { openPopup } = useLeadMagnet();

   return (
      <section className="py-16 bg-[#bf0000] text-white overflow-hidden relative">
         {/* Background Pattern & Fades */}
         <div className="absolute inset-0 opacity-10 pointer-events-none" 
              style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}>
         </div>
         <div className="absolute inset-0 bg-linear-to-br from-[#8B0000] via-[#bf0000] to-[#ff1a1a] opacity-90"></div>
         <div className="absolute top-0 left-0 w-full h-1/2 bg-linear-to-b from-black/30 to-transparent"></div>
         <div className="absolute bottom-0 right-0 w-2/3 h-2/3 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-white/10 to-transparent opacity-40 blur-3xl pointer-events-none"></div>

         <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
               
               {/* Tabs (Left side) */}
               <div className="w-full lg:w-1/3 space-y-3">
                  <div className="mb-8 relative">
                     {/* Custom Section Heading */}
                     <div className="relative flex items-stretch">
                        <div className="w-4 h-auto bg-black mr-4 shrink-0"></div>
                        <div className="flex flex-col justify-center text-white">
                           <h3 className="text-xl font-medium mb-0 leading-none capitalize opacity-90">Our Solutions</h3>
                           <h2 className="text-4xl lg:text-5xl font-bold leading-tight capitalize">Products & Services</h2>
                        </div>
                     </div>
                     <p className="text-white/80 mt-6 font-light text-lg leading-relaxed pl-8 border-l border-white/10">
                        Explore our comprehensive range of infrastructure solutions designed for reliability and performance.
                     </p>
                  </div>

                  <div className="flex flex-col space-y-2">
                     {services.map((service, index) => (
                        <button
                          key={service.id}
                          onClick={() => setActiveTab(index)}
                          className={`w-full text-left py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-between group border relative overflow-hidden cursor-pointer ${
                              activeTab === index
                                 ? 'bg-white text-[#bf0000] border-white shadow-lg translate-x-2'
                                 : 'bg-transparent border-white/10 text-white/70 hover:bg-white/5 hover:border-white/30 hover:text-white hover:translate-x-1'
                          }`}
                        >
                           <span className="font-semibold text-base tracking-wide z-10 relative">{service.title}</span>
                           {activeTab === index && (
                              <svg className="w-4 h-4 animate-in slide-in-from-left-2 duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                           )}
                        </button>
                     ))}
                  </div>
               </div>

               {/* Content (Right side) */}
               <div className="w-full lg:w-2/3 relative min-h-[400px] lg:h-[480px]">
                  {services.map((service, index) => (
                     <div
                        key={service.id}
                        className={`absolute inset-0 transition-all duration-500 ease-out ${
                           activeTab === index 
                              ? 'opacity-100 translate-x-0 z-10' 
                              : 'opacity-0 translate-x-4 pointer-events-none z-0'
                        }`}
                     >
                        <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-2xl group bg-black">
                           <Image
                              src={service.image}
                              alt={service.title}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                           />
                           
                           {/* Overlay Gradient */}
                           <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/50 to-transparent"></div>

                           {/* Content */}
                           <div className="absolute bottom-0 left-0 w-full p-8">
                              <div className={`transition-all duration-500 transform ${activeTab === index ? 'translate-y-0 opacity-100 delay-100' : 'translate-y-4 opacity-0'}`}>
                                 <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">{service.title}</h3>
                                 <p className="text-gray-300 text-base leading-relaxed max-w-xl mb-6 line-clamp-3 md:line-clamp-none">
                                    {service.description}
                                 </p>
                                 
                                 <button 
                                    onClick={openPopup}
                                    className="inline-flex items-center gap-2 text-sm font-bold text-white group/btn hover:text-red-400 transition-colors cursor-pointer"
                                 >
                                    <span className="border-b-2 border-white/20 pb-0.5 group-hover/btn:border-red-400 transition-all">Enquire Now</span>
                                    <svg className="w-4 h-4 transform transition-transform group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                 </button>
                              </div>
                           </div>

                           {/* Decorative Card Label from screenshot style */}
                           <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full">
                              <span className="text-xs font-medium text-white tracking-wider uppercase">Top Selling</span>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>
   );
}
