'use client';

import React from 'react';
import Image from 'next/image';
import SectionHeading from './SectionHeading';
import Link from 'next/link';

const blogs = [
   {
      id: 1,
      title: "The Future of Data Center Cooling Efficiency",
      excerpt: "Explore the latest innovations in liquid cooling and airflow management that are revolutionizing energy efficiency in modern data centers.",
      date: "Oct 24, 2024",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=800"
   },
   {
      id: 2,
      title: "Choosing the Right Rack for Your Edge Deployment",
      excerpt: "A comprehensive guide to selecting rugged and secure enclosures for edge computing environments where reliability is paramount.",
      date: "Nov 12, 2024",
      category: "Infrastructure",
      image: "https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&q=80&w=800"
   },
   {
      id: 3,
      title: "5 Key Security Features for Outdoor Telecom Cabinets",
      excerpt: "Protect your critical network assets from vandalism and environmental threats with these essential security specifications.",
      date: "Dec 05, 2024",
      category: "Security",
      image: "https://images.unsplash.com/photo-1563770095-5150c734c30d?auto=format&fit=crop&q=80&w=800"
   }
];

export default function BlogSection() {
   return (
      <section className="py-24 bg-black overflow-hidden relative">
         <div className="container mx-auto px-4">

            {/* Header Section - Replicating Leading Products Layout */}
            <div className="flex flex-col lg:flex-col gap-12 mb-16 relative z-10 items-start">

               {/* Left: Title */}
               <div className="w-full relative">
                  <SectionHeading
                     subtitle="Insights"
                     title="Latest News & Blogs"
                     watermark="BLOG"
                     textColor="white"
                  />
               </div>

               {/* Right: Description */}
               <div className="lg:w-7/12 flex items-center lg:pt-8">
                  <p className="text-gray-400 leading-relaxed text-sm md:text-[15px] font-light tracking-wide animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-forwards opacity-80">
                     Stay updated with the latest trends, insights, and company news. Our blog covers everything from data center best practices to new product launches and industry innovations.
                  </p>
               </div>
            </div>

            {/* Blog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {blogs.map((blog, index) => (
                  <article
                     key={blog.id}
                     className="group bg-zinc-900 rounded-2xl overflow-hidden border border-white/10 shadow-sm hover:shadow-white/10 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
                  >
                     {/* Image Wrapper */}
                     <div className="relative h-64 overflow-hidden">
                        <Image
                           src={blog.image}
                           alt={blog.title}
                           fill
                           className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                        />
                        <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider shadow-sm">
                           {blog.category}
                        </div>
                     </div>

                     {/* Content */}
                     <div className="p-8 flex flex-col grow">
                        <div className="flex items-center gap-2 text-xs text-gray-500 font-medium mb-4 uppercase tracking-wide">
                           <span>{blog.date}</span>
                           <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                           <span>MTS Infonet</span>
                        </div>

                        <Link href={`/blog/${blog.id}`} className="block mb-3">
                           <h3 className="text-xl font-bold text-white line-clamp-2 group-hover:text-white transition-colors duration-700">
                              <span className="bg-linear-to-r from-white to-white bg-size-[0%_2px] bg-no-repeat bg-bottom-left group-hover:bg-size-[100%_2px] transition-all duration-1000 ease-out box-decoration-clone">
                                 {blog.title}
                              </span>
                           </h3>
                        </Link>

                        <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3 grow">
                           {blog.excerpt}
                        </p>

                        <div className="mt-auto pt-6 border-t border-white/10">
                           <Link
                              href={`/blog/${blog.id}`}
                              className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#bf0000] transition-colors group/link"
                           >
                              Read Full Article
                              <svg className="w-4 h-4 transform transition-transform group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                              </svg>
                           </Link>
                        </div>
                     </div>
                  </article>
               ))}
            </div>
         </div>
      </section>
   );
}
