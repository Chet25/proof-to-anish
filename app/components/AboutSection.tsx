import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutSection() {
  return (
    <section className="py-10 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Column - Image */}
          <div className="relative min-h-[500px] lg:min-h-[600px] w-full animate-in fade-in slide-in-from-left-8 duration-1000 select-none">
            <div className="absolute inset-0 h-full w-full rounded-2xl overflow-hidden">
              <Image
                src="/images/about-section-image.png"
                alt="About MTS Infonet Factory"
                fill
                className="object-contain transition-transform duration-700 pointer-events-none"
                draggable={false}
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-4 animate-in fade-in slide-in-from-right-8 duration-1000">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#bf0000]">About MTS Infonet</h2>

            <p className="text-gray-600 leading-relaxed text-md text-justify font-light">
              Established in 2004, MTS Infonet, an ISO certified company, has been at the forefront of revolutionizing the data centre and IT industry with our top-of-the-line network racks, telecom cabinets and a comprehensive range of accessories. With a steadfast commitment to innovation, reliability and customer satisfaction, we have earned a reputation as a trusted manufacturer and supplier, serving clients globally. We aspire to establish ourselves as a frontrunner in the realm of racks and various metal sheet products, expanding our business footprint across India and beyond.
            </p>

            <ul className="space-y-3">
              {[
                "Our products are engineered to the highest standards.",
                "Stay ahead of the curve with our innovative designs.",
                "Seamless integration with your existing infrastructure.",
                "Customizable solutions tailored to your specific requirements."
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 group hover:translate-x-2 transition-transform duration-300">
                  {/* Red Arrow Icon */}
                  <span className="mt-1 shrink-0 text-[#bf0000]">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 000-1.06l-3-3a.75.75 0 10-1.06 1.06l1.72 1.72H8.25a.75.75 0 000 1.5h5.69l-1.72 1.72a.75.75 0 101.06 1.06l3-3z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="font-medium text-gray-800 text-md">{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Link href="#" className="inline-block bg-[#a31717] hover:bg-[#8a1212] text-white font-bold py-3 px-8 rounded shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 uppercase tracking-wide text-xs">
                Know More..
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
