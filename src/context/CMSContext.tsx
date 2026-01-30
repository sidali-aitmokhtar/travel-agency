import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { destinations as defaultDestinations, tours as defaultTours, testimonials as defaultTestimonials, companyInfo as defaultCompanyInfo } from '../data/cms';
import type { Destination, Tour, Testimonial } from '../data/cms';

interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  socialMedia: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
}

interface CMSData {
  destinations: Destination[];
  tours: Tour[];
  testimonials: Testimonial[];
  companyInfo: CompanyInfo;
}

interface CMSContextType {
  data: CMSData;
  updateDestinations: (destinations: Destination[]) => void;
  updateTours: (tours: Tour[]) => void;
  updateTestimonials: (testimonials: Testimonial[]) => void;
  updateCompanyInfo: (companyInfo: CompanyInfo) => void;
  resetToDefaults: () => void;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

const STORAGE_KEY = 'travel-agency-cms-data';

function loadDataFromStorage(): CMSData | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading data from storage:', error);
  }
  return null;
}

function saveDataToStorage(data: CMSData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data to storage:', error);
  }
}

export function CMSProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<CMSData>(() => {
    const stored = loadDataFromStorage();
    if (stored) {
      return stored;
    }
    return {
      destinations: defaultDestinations,
      tours: defaultTours,
      testimonials: defaultTestimonials,
      companyInfo: defaultCompanyInfo,
    };
  });

  useEffect(() => {
    saveDataToStorage(data);
  }, [data]);

  const updateDestinations = (destinations: Destination[]) => {
    setData((prev) => ({ ...prev, destinations }));
  };

  const updateTours = (tours: Tour[]) => {
    setData((prev) => ({ ...prev, tours }));
  };

  const updateTestimonials = (testimonials: Testimonial[]) => {
    setData((prev) => ({ ...prev, testimonials }));
  };

  const updateCompanyInfo = (companyInfo: CompanyInfo) => {
    setData((prev) => ({ ...prev, companyInfo }));
  };

  const resetToDefaults = () => {
    const defaultData: CMSData = {
      destinations: defaultDestinations,
      tours: defaultTours,
      testimonials: defaultTestimonials,
      companyInfo: defaultCompanyInfo,
    };
    setData(defaultData);
    saveDataToStorage(defaultData);
  };

  return (
    <CMSContext.Provider
      value={{
        data,
        updateDestinations,
        updateTours,
        updateTestimonials,
        updateCompanyInfo,
        resetToDefaults,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
}

export function useCMS() {
  const context = useContext(CMSContext);
  if (context === undefined) {
    throw new Error('useCMS must be used within a CMSProvider');
  }
  return context;
}

