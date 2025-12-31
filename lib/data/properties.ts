import fs from 'fs';
import path from 'path';
import { Property } from '@/types/property';
import { PropertyFormData } from '@/lib/validations/property';

const DATA_FILE = path.join(process.cwd(), 'data', 'properties.json');

// Ensure data directory and file exist
function ensureDataFile() {
  const dataDir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]', 'utf8');
  }
}

export function getAllProperties(): Property[] {
  try {
    ensureDataFile();
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data) as Property[];
  } catch (error) {
    console.error('Error reading properties:', error);
    return [];
  }
}

export function getPropertyById(id: string): Property | null {
  const properties = getAllProperties();
  return properties.find(property => property.id === id) || null;
}

export function createProperty(propertyData: PropertyFormData): Property {
  const properties = getAllProperties();
  const newProperty: Property = {
    ...propertyData,
    id: generateId(),
    images: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  properties.push(newProperty);
  saveProperties(properties);
  return newProperty;
}

export function updateProperty(id: string, propertyData: Partial<PropertyFormData>): Property | null {
  const properties = getAllProperties();
  const index = properties.findIndex(property => property.id === id);
  
  if (index === -1) {
    return null;
  }
  
  properties[index] = {
    ...properties[index],
    ...propertyData,
    updatedAt: new Date().toISOString(),
  };
  
  saveProperties(properties);
  return properties[index];
}

export function deleteProperty(id: string): boolean {
  const properties = getAllProperties();
  const index = properties.findIndex(property => property.id === id);
  
  if (index === -1) {
    return false;
  }
  
  properties.splice(index, 1);
  saveProperties(properties);
  return true;
}

function saveProperties(properties: Property[]): void {
  try {
    ensureDataFile();
    fs.writeFileSync(DATA_FILE, JSON.stringify(properties, null, 2), 'utf8');
  } catch (error) {
    console.error('Error saving properties:', error);
    throw new Error('Failed to save properties');
  }
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function searchProperties(
  query?: string,
  filters?: {
    propertyType?: string;
    status?: string;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    bathrooms?: number;
  }
): Property[] {
  let properties = getAllProperties();
  
  // Text search
  if (query) {
    const searchTerm = query.toLowerCase();
    properties = properties.filter(property =>
      property.title.toLowerCase().includes(searchTerm) ||
      property.description.toLowerCase().includes(searchTerm) ||
      property.location.toLowerCase().includes(searchTerm)
    );
  }
  
  // Apply filters
  if (filters) {
    if (filters.propertyType) {
      properties = properties.filter(p => p.propertyType === filters.propertyType);
    }
    if (filters.status) {
      properties = properties.filter(p => p.status === filters.status);
    }
    if (filters.minPrice !== undefined) {
      properties = properties.filter(p => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      properties = properties.filter(p => p.price <= filters.maxPrice!);
    }
    if (filters.bedrooms !== undefined) {
      properties = properties.filter(p => p.bedrooms >= filters.bedrooms!);
    }
    if (filters.bathrooms !== undefined) {
      properties = properties.filter(p => p.bathrooms >= filters.bathrooms!);
    }
  }
  
  return properties;
}

export function paginateProperties(
  properties: Property[],
  page: number = 1,
  limit: number = 10
): { properties: Property[]; pagination: { currentPage: number; totalPages: number; totalItems: number; itemsPerPage: number } } {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedProperties = properties.slice(startIndex, endIndex);
  
  return {
    properties: paginatedProperties,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(properties.length / limit),
      totalItems: properties.length,
      itemsPerPage: limit,
    },
  };
}