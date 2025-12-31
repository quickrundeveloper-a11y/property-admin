import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit, 
  startAfter,
  DocumentSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject, FirebaseStorage } from 'firebase/storage';
import { db, storage } from '@/lib/firebase';
import { serverDb } from '@/lib/firebase-server';
import { Property } from '@/types/property';
import { PropertyFormData } from '@/lib/validations/property';

const COLLECTION_NAME = 'properties';

// Check if Firebase is configured and get the appropriate db instance
const getFirestoreDb = () => {
  // Check if we're on server-side (Node.js environment)
  if (typeof window === 'undefined') {
    return serverDb; // Use server-side Firebase
  } else {
    return db; // Use client-side Firebase
  }
};

// Check if Firebase is configured
const isFirebaseConfigured = () => {
  const firestoreDb = getFirestoreDb();
  return firestoreDb !== null;
};

// Create new property in Firebase Firestore
export const createProperty = async (propertyData: PropertyFormData): Promise<Property> => {
  try {
    console.log('🔥 Creating property in Firebase...');
    
    const firestoreDb = getFirestoreDb();
    
    if (!isFirebaseConfigured() || !firestoreDb) {
      throw new Error('Firebase not configured properly');
    }

    // Prepare property data with timestamps
    const now = new Date().toISOString();
    const newPropertyData = {
      ...propertyData,
      images: propertyData.images || [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    console.log('📝 Property data to save:', newPropertyData);

    // Create document in 'properties' collection (collection will be auto-created if it doesn't exist)
    const propertiesCollection = collection(firestoreDb, COLLECTION_NAME);
    const docRef = await addDoc(propertiesCollection, newPropertyData);
    
    console.log('✅ Property created with ID:', docRef.id);

    // Return the created property with the generated ID
    const createdProperty: Property = {
      id: docRef.id,
      ...propertyData,
      images: propertyData.images || [],
      createdAt: now,
      updatedAt: now,
    };

    return createdProperty;
  } catch (error) {
    console.error('❌ Error creating property in Firebase:', error);
    throw new Error(`Failed to create property: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

// Get all properties with pagination and filters
export const getProperties = async (
  pageSize: number = 10,
  lastDoc?: DocumentSnapshot,
  filters?: {
    search?: string;
    propertyType?: string;
    status?: string;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    bathrooms?: number;
  }
) => {
  try {
    const firestoreDb = getFirestoreDb();
    
    if (!isFirebaseConfigured() || !firestoreDb) {
      throw new Error('Firebase not configured - use local data instead');
    }

    let q = query(
      collection(firestoreDb, COLLECTION_NAME),
      orderBy('createdAt', 'desc')
    );

    // Apply filters
    if (filters?.propertyType) {
      q = query(q, where('propertyType', '==', filters.propertyType));
    }
    if (filters?.status) {
      q = query(q, where('status', '==', filters.status));
    }
    if (filters?.minPrice) {
      q = query(q, where('price', '>=', filters.minPrice));
    }
    if (filters?.maxPrice) {
      q = query(q, where('price', '<=', filters.maxPrice));
    }
    if (filters?.bedrooms) {
      q = query(q, where('bedrooms', '>=', filters.bedrooms));
    }
    if (filters?.bathrooms) {
      q = query(q, where('bathrooms', '>=', filters.bathrooms));
    }

    // Add pagination
    if (lastDoc) {
      q = query(q, startAfter(lastDoc));
    }
    q = query(q, limit(pageSize));

    const querySnapshot = await getDocs(q);
    const properties: Property[] = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      properties.push({
        id: doc.id,
        ...data,
        // Convert Firestore timestamps to ISO strings for consistency
        createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
        updatedAt: data.updatedAt?.toDate?.()?.toISOString() || data.updatedAt,
      } as Property);
    });

    // Filter by search term (client-side for simplicity)
    let filteredProperties = properties;
    if (filters?.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredProperties = properties.filter(property =>
        property.title.toLowerCase().includes(searchTerm) ||
        property.description.toLowerCase().includes(searchTerm) ||
        property.location.toLowerCase().includes(searchTerm)
      );
    }

    return {
      properties: filteredProperties,
      lastDoc: querySnapshot.docs[querySnapshot.docs.length - 1],
      hasMore: querySnapshot.docs.length === pageSize
    };
  } catch (error) {
    console.error('Error getting properties:', error);
    throw error;
  }
};

// Get single property by ID
export const getProperty = async (id: string): Promise<Property | null> => {
  try {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured - use local data instead');
    }

    if (!db) {
      throw new Error('Firebase database not initialized');
    }

    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
        // Convert Firestore timestamps to ISO strings
        createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
        updatedAt: data.updatedAt?.toDate?.()?.toISOString() || data.updatedAt,
      } as Property;
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error getting property:', error);
    throw error;
  }
};

// Update property
export const updateProperty = async (id: string, propertyData: Partial<PropertyFormData>): Promise<Property> => {
  try {
    console.log('🔄 Updating property:', id);
    
    const firestoreDb = getFirestoreDb();
    
    if (!isFirebaseConfigured() || !firestoreDb) {
      throw new Error('Firebase not configured properly');
    }

    const docRef = doc(firestoreDb, COLLECTION_NAME, id);
    const updateData = {
      ...propertyData,
      updatedAt: serverTimestamp(),
    };

    console.log('📝 Updating property with data:', updateData);
    await updateDoc(docRef, updateData);
    
    // Get updated document
    const updatedDoc = await getDoc(docRef);
    const data = updatedDoc.data();
    
    if (!data) {
      throw new Error('Property not found after update');
    }
    
    console.log('✅ Property updated successfully');
    
    return {
      id: updatedDoc.id,
      ...data,
      createdAt: data?.createdAt?.toDate?.()?.toISOString() || data?.createdAt,
      updatedAt: data?.updatedAt?.toDate?.()?.toISOString() || data?.updatedAt,
    } as Property;
  } catch (error) {
    console.error('❌ Error updating property:', error);
    throw error;
  }
};

// Delete property
export const deleteProperty = async (id: string): Promise<void> => {
  try {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured - use local data instead');
    }

    if (!db) {
      throw new Error('Firebase database not initialized');
    }

    // First get the property to delete associated images
    const property = await getProperty(id);
    
    if (property && property.images && property.images.length > 0) {
      // Delete all associated images
      const deletePromises = property.images.map(async (imageUrl) => {
        try {
          if (storage) {
            const imageRef = ref(storage, imageUrl);
            await deleteObject(imageRef);
          }
        } catch (error) {
          console.warn('Error deleting image:', error);
        }
      });
      await Promise.all(deletePromises);
    }

    // Delete the document
    await deleteDoc(doc(db, COLLECTION_NAME, id));
  } catch (error) {
    console.error('Error deleting property:', error);
    throw error;
  }
};

// Upload property images
export const uploadPropertyImages = async (propertyId: string, files: File[]): Promise<string[]> => {
  try {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured - image upload not available in demo mode');
    }

    if (!storage) {
      throw new Error('Firebase storage not initialized');
    }

    // Type assertion after null check
    const firebaseStorage = storage as FirebaseStorage;

    const uploadPromises = files.map(async (file, index) => {
      const fileName = `${propertyId}_${index}_${Date.now()}.${file.name.split('.').pop()}`;
      const storageRef = ref(firebaseStorage, `properties/${propertyId}/${fileName}`);
      
      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);
      return downloadURL;
    });

    const imageUrls = await Promise.all(uploadPromises);
    
    // Update property with image URLs
    if (db) {
      const docRef = doc(db, COLLECTION_NAME, propertyId);
      await updateDoc(docRef, {
        images: imageUrls,
        updatedAt: serverTimestamp(),
      });
    }

    return imageUrls;
  } catch (error) {
    console.error('Error uploading images:', error);
    throw error;
  }
};

// Get properties count for dashboard
export const getPropertiesStats = async () => {
  try {
    if (!isFirebaseConfigured()) {
      // Return demo stats
      return {
        total: 4,
        available: 2,
        pending: 1,
        sold: 1,
      };
    }

    if (!db) {
      throw new Error('Firebase database not initialized');
    }

    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    const properties: Property[] = [];
    
    querySnapshot.forEach((doc) => {
      properties.push({
        id: doc.id,
        ...doc.data()
      } as Property);
    });

    const stats = {
      total: properties.length,
      available: properties.filter(p => p.status === 'available').length,
      pending: properties.filter(p => p.status === 'pending').length,
      sold: properties.filter(p => p.status === 'sold').length,
    };

    return stats;
  } catch (error) {
    console.error('Error getting properties stats:', error);
    throw error;
  }
};
