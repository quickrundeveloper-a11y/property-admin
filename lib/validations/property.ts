import { z } from 'zod';

export const contactInfoSchema = z.object({
  name: z.string().min(1, 'Contact name is required'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  email: z.string().email('Invalid email address'),
});







export const propertyFormSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(1000, 'Description must be less than 1000 characters'),
  price: z.number().min(0, 'Price must be a positive number'),
  location: z.string().min(1, 'Location is required'),
  bedrooms: z.number().min(0, 'Bedrooms must be at least 0').max(20, 'Bedrooms must be less than 20'),
  bathrooms: z.number().min(0, 'Bathrooms must be at least 0').max(20, 'Bathrooms must be less than 20'),
  area: z.number().min(1, 'Area must be greater than 0'),
  propertyType: z.enum(['apartment', 'house', 'condo', 'townhouse']),
  status: z.enum(['available', 'sold', 'pending']),
  amenities: z.array(z.string()),
  features: z.array(z.string()),
  contactInfo: contactInfoSchema,
  images: z.array(z.string()),
});

export const propertySchema = propertyFormSchema.extend({
  id: z.string(),
  images: z.array(z.string()).default([]),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const searchFiltersSchema = z.object({
  search: z.string().optional(),
  propertyType: z.enum(['apartment', 'house', 'condo', 'townhouse']).optional(),
  status: z.enum(['available', 'sold', 'pending']).optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  bedrooms: z.number().min(0).optional(),
  bathrooms: z.number().min(0).optional(),
});

export type PropertyFormData = z.infer<typeof propertyFormSchema>;
export type Property = z.infer<typeof propertySchema>;
export type PropertySearchFilters = z.infer<typeof searchFiltersSchema>;