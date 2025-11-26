'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const testimonials = [
   {
      id: 1,
      name: "John Doe",
      role: "CEO, TechCorp",
      content: "MTS Infonet provided us with exceptional server rack solutions. Their attention to detail and quality build is unmatched.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?img=11"
   },
   {
      id: 2,
      name: "Sarah Smith",
      role: "Operations Manager, DataFlow",
      content: "We upgraded our entire data center with MTS cabinets. The cooling efficiency improved significantly. Highly recommended!",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?img=5"
   },
   {
      id: 3,
      name: "Michael Brown",
      role: "IT Director, NetServe",
      content: "Great customer service and timely delivery. The customizable options allowed us to fit everything perfectly.",
      rating: 4,
      avatar: "https://i.pravatar.cc/150?img=13"
   },
];

export default function Testimonials() {
   return (
      <section className="py-24 bg-gray-50">
         <div className="container mx-auto px-4">
            {/* Header Section */}
            <div className="text-center mb-16">
               <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="text-gray-600 font-medium text-base">
                     We are <span className="text-[#bf0000]">Happy</span>, for our client&apos;s reviews.
                  </span>
               </div>
               <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Hear What Our Clients Have To Say</h2>
               <p className="text-gray-600 text-md max-w-2xl mx-auto font-light">
                  Join the ranks of happy customers who have experienced excellence firsthand.
               </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
               {testimonials.map((testimonial) => (
                  <div
                     key={testimonial.id}
                     className="bg-white text-gray-800 p-8 rounded-2xl shadow-lg flex flex-col relative group hover:-translate-y-2 transition-all duration-300 border border-gray-100 hover:border-red-100 bg-linear-to-br from-white to-red-100"
                  >
                     {/* Quote Icon Background */}
                     <div className="absolute top-6 right-6 text-gray-100 pointer-events-none">
                        <svg className='size-12 text-[#bf0000]/10' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 31 24"><path fill="currentColor" d="M16.948 6.27a5.801 5.801 0 0 1 1.904-4.551l.005-.004A6.824 6.824 0 0 1 23.619.001h-.011a7.208 7.208 0 0 1 5.676 2.298l.004.004a8.796 8.796 0 0 1 2.057 6.143l.001-.021a16.241 16.241 0 0 1-1.265 6.769l.04-.107a16.206 16.206 0 0 1-2.95 4.567l.011-.012a14.879 14.879 0 0 1-3.504 2.803l-.072.038a21.8 21.8 0 0 1-3.076 1.467l-.156.053l-3.134-5.29a8.091 8.091 0 0 0 3.317-2.482l.013-.017a6.874 6.874 0 0 0 1.565-3.641l.003-.032a4.842 4.842 0 0 1-3.571-1.708l-.006-.007a6.339 6.339 0 0 1-1.614-4.57l-.001.015zM0 6.27a5.807 5.807 0 0 1 1.905-4.551l.005-.004A6.819 6.819 0 0 1 6.672.001h-.011a7.204 7.204 0 0 1 5.676 2.298l.004.005a8.792 8.792 0 0 1 2.057 6.144l.001-.021a16.241 16.241 0 0 1-1.265 6.769l.04-.107a16.203 16.203 0 0 1-2.949 4.567l.011-.012a14.884 14.884 0 0 1-3.505 2.803l-.072.038a21.69 21.69 0 0 1-3.076 1.467l-.156.053l-3.133-5.29a8.093 8.093 0 0 0 3.317-2.484l.013-.017a6.874 6.874 0 0 0 1.565-3.641l.003-.032a4.836 4.836 0 0 1-3.569-1.708l-.006-.007A6.335 6.335 0 0 1 0 6.257l-.001.015z" /></svg>
                     </div>

                     {/* Stars */}
                     <div className="flex space-x-1 mb-4 text-[#bf0000]">
                        {[...Array(5)].map((_, i) => (
                           <svg key={i} xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${i < testimonial.rating ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20" fill="currentColor">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                           </svg>
                        ))}
                     </div>

                     <p className="text-lg italic font-medium mb-6 leading-relaxed grow text-gray-700">
                        "{testimonial.content}"
                     </p>

                     <div className="mt-auto pt-4 border-t border-gray-100 flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gray-200 shrink-0">
                           <Image
                              src={testimonial.avatar}
                              alt={testimonial.name}
                              fill
                              className="object-cover"
                           />
                        </div>
                        <div>
                           <h4 className="text-lg font-bold uppercase tracking-wide text-gray-900">{testimonial.name}</h4>
                           <p className="text-gray-500 text-sm">{testimonial.role}</p>
                        </div>
                     </div>
                  </div>
               ))}
            </div>

            {/* View More Button */}
            <div className="text-center">
               <Link
                  href="/testimonials"
                  className="inline-flex bg-transparent hover:bg-[#bf0000] text-[#bf0000] hover:text-white font-bold py-3 px-8 border-2 border-[#bf0000] rounded shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 uppercase tracking-wide text-sm gap-2 items-center "
               >
                  View More Testimonials
                  <svg className='size-5 ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="none" stroke='currentcolor' strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.5 10.5L21 3m-5 0h5v5m0 6v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" /></svg>
               </Link>
            </div>
         </div>
      </section>
   );
}
