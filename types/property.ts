export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  propertyType: 'apartment' | 'house' | 'condo' | 'townhouse';
  status: 'available' | 'sold' | 'pending';
  images: string[];
  amenities: string[];
  features: string[];
  contactInfo: {
    name: string;
    phone: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface PropertySearchFilters {
  search?: string;
  propertyType?: Property['propertyType'];
  status?: Property['status'];
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PropertyListResponse {
  properties: Property[];
  pagination: PaginationInfo;
}