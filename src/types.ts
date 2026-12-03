/**
 * Nova Prestij Gayrimenkul - Types
 */

export type ListingType = 'sale' | 'rent';
export type ListingCategory = 'residential' | 'commercial' | 'land' | 'project';
export type ListingStatus = 'active' | 'passive' | 'sold' | 'rented';

export interface Location {
  city: string;
  district: string;
  neighborhood: string;
  address: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface PropertyFeatures {
  grossArea: number;
  netArea: number;
  roomCount: string;
  buildingAge: string;
  floor: string;
  totalFloors: string;
  heating: string;
  bathrooms: number;
  balcony: boolean;
  furnished: boolean;
  parking: boolean;
  inSite: boolean;
  suitableForCredit: boolean;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  type: ListingType;
  category: ListingCategory;
  propertyType: string;
  price: number;
  currency: 'TRY' | 'USD' | 'EUR';
  location: Location;
  features: PropertyFeatures;
  images: string[];
  agentId: string;
  status: ListingStatus;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  photo: string;
  phone: string;
  whatsapp: string;
  email: string;
  about: string;
  specialties: string[];
  languages: string[];
  rating: number;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'contact' | 'valuation' | 'viewing' | 'submission';
  listingId?: string;
  agentId?: string;
  message?: string;
  status: 'new' | 'contacted' | 'processing' | 'closed' | 'lost';
  data?: any;
  createdAt: string;
}

export interface Appointment {
  id: string;
  listingId: string;
  agentId: string;
  customerName: string;
  customerPhone: string;
  date: string;
  time: string;
  type: 'in_person' | 'phone' | 'video';
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface SiteSettings {
  companyName: string;
  slogan: string;
  logo?: string;
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
    social: {
      facebook?: string;
      instagram?: string;
      linkedin?: string;
      youtube?: string;
    };
  };
  appearance: {
    primaryColor: string;
    secondaryColor: string;
  };
}

export const THEME = {
  colors: {
    brokenWhite: '#F6F3ED',
    navy: '#0B172A',
    anthracite: '#18202B',
    bronze: '#B9915B',
    lightGray: '#E8E6E1',
    white: '#FFFFFF',
  },
};
