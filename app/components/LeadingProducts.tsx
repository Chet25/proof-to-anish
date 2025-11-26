'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import SectionHeading from './SectionHeading';
import ProductCard from './ProductCard';
import ContactModal from './ContactModal';

const products = Array(15).fill({
	title: "IP Rated Outdoor Racks",
	image: "/images/ip-rated-outdoor-racks.jpg"
});

export default function LeadingProducts() {
	const scrollContainerRef = useRef<HTMLDivElement>(null);
	const [isDragging, setIsDragging] = useState(false);
	const [startX, setStartX] = useState(0);
	const [scrollLeft, setScrollLeft] = useState(0);
	const [scrollProgress, setScrollProgress] = useState(0);

	// Modal State
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [selectedProduct, setSelectedProduct] = useState('');

	const handleContactClick = (productTitle: string) => {
		setSelectedProduct(productTitle);
		setIsModalOpen(true);
	};


	const scroll = (direction: 'left' | 'right') => {
		if (scrollContainerRef.current) {
			const { current } = scrollContainerRef;
			const scrollAmount = current.clientWidth / 2; // Scroll half the screen width
			current.scrollBy({
				left: direction === 'right' ? scrollAmount : -scrollAmount,
				behavior: 'smooth'
			});
		}
	};

	const handleScroll = () => {
		if (scrollContainerRef.current) {
			const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
			// Calculate percentage (0 to 100)
			const maxScroll = scrollWidth - clientWidth;
			const progress = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
			setScrollProgress(progress);
		}
	};

	// Grab & Scroll Handlers
	const handleMouseDown = (e: React.MouseEvent) => {
		if (!scrollContainerRef.current) return;
		setIsDragging(true);
		setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
		setScrollLeft(scrollContainerRef.current.scrollLeft);
		scrollContainerRef.current.style.cursor = 'grabbing';
	};

	const handleMouseLeave = () => {
		if (!isDragging) return;
		setIsDragging(false);
		if (scrollContainerRef.current) scrollContainerRef.current.style.cursor = 'grab';
	};

	const handleMouseUp = () => {
		setIsDragging(false);
		if (scrollContainerRef.current) scrollContainerRef.current.style.cursor = 'grab';
	};

	const handleMouseMove = (e: React.MouseEvent) => {
		if (!isDragging || !scrollContainerRef.current) return;
		e.preventDefault();
		const x = e.pageX - scrollContainerRef.current.offsetLeft;
		const walk = (x - startX) * 2; // Scroll speed multiplier
		scrollContainerRef.current.scrollLeft = scrollLeft - walk;
	};

	return (
		<section className="bg-black text-white py-20 overflow-hidden relative">
			{/* Background decorative shape */}
			<div className="absolute bottom-0 left-0 pointer-events-none h-1/3 w-1/3">
				<Image
					src="/images/sv_shape.png"
					alt=""
					width={300}
					height={300}
					className="object-contain"
				/>
			</div>

			<div className="container mx-auto px-4">

				{/* Top Section: Title & Description */}
				<div className="flex flex-col lg:flex-row gap-12 mb-16 relative z-10 items-start">

					{/* Left: Title */}
					<div className="lg:w-5/12 relative">
						<SectionHeading
							subtitle="industry"
							title="Leading Products"
							watermark="MTS"
							textColor="white"
						/>
					</div>

					{/* Right: Description */}
					<div className="lg:w-7/12 flex items-center lg:pt-8">
						<p className="text-gray-400 opacity-70 leading-relaxed text-sm md:text-[15px] font-light tracking-wide animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-forwards">
							Discover a world of unparalleled quality and functionality with our extensive range of network racks, telecom cabinets and state-of-the-art IT infrastructure accessories. From compact solutions for small-scale deployments to robust, enterprise-grade infrastructure for large-scale data centres, our best server rack company in India offers products tailored to meet your specific requirements.
						</p>
					</div>
				</div>

				{/* Bottom Section: Product Carousel */}
				<div className="relative group/carousel">

					{/* Scrollable Track */}
					<div
						ref={scrollContainerRef}
						className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide cursor-grab select-none px-4 md:px-0" // Added padding for better edge visibility
						onMouseDown={handleMouseDown}
						onMouseLeave={handleMouseLeave}
						onMouseUp={handleMouseUp}
						onMouseMove={handleMouseMove}
						onScroll={handleScroll}
						style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
					>
						{products.map((product, index) => (
							<ProductCard
								key={index}
								title={product.title}
								image={product.image}
								onContactClick={() => handleContactClick(product.title)}
							/>
						))}
					</div>

					{/* Navigation Buttons - Flanking */}
					<button
						onClick={() => scroll('left')}
						className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-black/80 hover:bg-[#bf0000] rounded-full transition-all text-white z-40 backdrop-blur-sm border border-white/10 shadow-xl active:scale-95"
						aria-label="Scroll Left"
					>
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
					</button>
					<button
						onClick={() => scroll('right')}
						className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-black/80 hover:bg-[#bf0000] rounded-full transition-all text-white z-40 backdrop-blur-sm border border-white/10 shadow-xl active:scale-95"
						aria-label="Scroll Right"
					>
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
					</button>

					{/* Progress Bar Indicator */}
					<div className="flex justify-center mt-6">
						<div className="w-64 h-1.5 bg-gray-800 rounded-full overflow-hidden">
							<div
								className="h-full bg-[#bf0000] rounded-full transition-all duration-300 ease-out"
								style={{ width: `${Math.max(5, scrollProgress)}%` }} // Min width so it's always visible
							></div>
						</div>
					</div>

				</div>

			</div>

			{/* Contact Modal */}
			<ContactModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				productTitle={selectedProduct}
			/>
		</section>
	);
}
