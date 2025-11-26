'use client';
import React from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  productTitle?: string;
}

export default function ContactModal({ isOpen, onClose, productTitle }: ContactModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-lg shadow-2xl overflow-hidden relative animate-in slide-in-from-bottom-4 duration-300">
        {/* Header */}
        <div className="bg-[#bf0000] p-4 flex justify-between items-center text-white">
          <h3 className="font-bold text-lg">Enquire about {productTitle || 'Product'}</h3>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        {/* Form */}
        <form className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#bf0000]" placeholder="Your Name" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#bf0000]" placeholder="john@example.com" />
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input type="tel" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#bf0000]" placeholder="+91 9876543210" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea className="w-full border border-gray-300 rounded px-3 py-2 h-24 resize-none focus:outline-none focus:border-[#bf0000]" placeholder="I am interested in..." />
          </div>
          
          <button type="button" onClick={onClose} className="w-full bg-[#bf0000] text-white font-bold py-3 rounded hover:bg-[#900000] transition-colors">
            Send Enquiry
          </button>
        </form>
      </div>
    </div>
  );
}
