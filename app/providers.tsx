'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import LeadMagnetPopup from './components/LeadMagnetPopup';

interface LeadMagnetContextType {
  isPopupOpen: boolean;
  openPopup: () => void;
  closePopup: () => void;
}

const LeadMagnetContext = createContext<LeadMagnetContextType | undefined>(undefined);

export function useLeadMagnet() {
  const context = useContext(LeadMagnetContext);
  if (!context) {
    throw new Error('useLeadMagnet must be used within a LeadMagnetProvider');
  }
  return context;
}

export function LeadMagnetProvider({ children }: { children: ReactNode }) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);

  return (
    <LeadMagnetContext.Provider value={{ isPopupOpen, openPopup, closePopup }}>
      {children}
      <LeadMagnetPopup isOpen={isPopupOpen} onClose={closePopup} />
    </LeadMagnetContext.Provider>
  );
}
