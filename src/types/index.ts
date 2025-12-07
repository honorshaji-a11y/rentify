export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'owner' | 'tenant';
  phone?: string;
  verified: boolean;
  createdAt: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  city: string;
  address: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  propertyType: 'apartment' | 'house' | 'penthouse' | 'studio' | 'loft';
  ownerId: string;
  images: string[];
  amenities: string[];
  available: boolean;
  verified: boolean;
  highlight: boolean;
  datePosted: string;
}

export interface Appointment {
  id: string;
  propertyId: string;
  userId: string;
  ownerId: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'canceled' | 'completed';
  message: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface PropertyFilters {
  city?: string;
  propertyType?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
}
