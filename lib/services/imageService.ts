import { storage } from '@/lib/firebase';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

export interface ImageUploadResult {
  url: string;
  filename: string;
  size: number;
}

export class ImageService {
  private static instance: ImageService;
  
  public static getInstance(): ImageService {
    if (!ImageService.instance) {
      ImageService.instance = new ImageService();
    }
    return ImageService.instance;
  }

  /**
   * Upload a single image to Firebase Storage
   */
  async uploadImage(file: File, propertyId: string): Promise<ImageUploadResult> {
    try {
      console.log('📤 Uploading image:', file.name, 'for property:', propertyId);
      
      if (!storage) {
        throw new Error('Firebase Storage not initialized');
      }
      
      // Validate file
      if (!file.type.startsWith('image/')) {
        throw new Error('File must be an image');
      }
      
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        throw new Error('File size must be less than 10MB');
      }

      // Create unique filename
      const timestamp = Date.now();
      const extension = file.name.split('.').pop() || 'jpg';
      const filename = `${timestamp}_${Math.random().toString(36).substring(2)}.${extension}`;
      
      // Create storage reference
      const storageRef = ref(storage, `properties/${propertyId}/images/${filename}`);
      
      // Upload file
      console.log('⬆️ Uploading to Firebase Storage...');
      const snapshot = await uploadBytes(storageRef, file);
      
      // Get download URL
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      console.log('✅ Image uploaded successfully:', downloadURL);
      
      return {
        url: downloadURL,
        filename: filename,
        size: file.size
      };
    } catch (error) {
      console.error('❌ Error uploading image:', error);
      
      // Check for specific Firebase Storage errors
      if (error instanceof Error) {
        if (error.message.includes('permission-denied') || error.message.includes('Permission denied')) {
          throw new Error('Firebase Storage permission denied. Please check Storage rules in Firebase Console.');
        }
        if (error.message.includes('network-request-failed')) {
          throw new Error('Network error. Please check your internet connection.');
        }
        if (error.message.includes('unauthorized')) {
          throw new Error('Unauthorized access to Firebase Storage. Please check authentication.');
        }
      }
      
      throw new Error(`Failed to upload image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Upload multiple images to Firebase Storage
   */
  async uploadImages(files: File[], propertyId: string): Promise<ImageUploadResult[]> {
    console.log('📤 Uploading', files.length, 'images for property:', propertyId);
    
    const uploadPromises = files.map(file => this.uploadImage(file, propertyId));
    
    try {
      const results = await Promise.all(uploadPromises);
      console.log('✅ All images uploaded successfully');
      return results;
    } catch (error) {
      console.error('❌ Error uploading images:', error);
      throw error;
    }
  }

  /**
   * Delete an image from Firebase Storage
   */
  async deleteImage(imageUrl: string): Promise<void> {
    try {
      console.log('🗑️ Deleting image:', imageUrl);
      
      if (!storage) {
        throw new Error('Firebase Storage not initialized');
      }
      
      // Extract the path from the URL
      const url = new URL(imageUrl);
      const pathMatch = url.pathname.match(/\/o\/(.+)\?/);
      
      if (!pathMatch) {
        throw new Error('Invalid image URL format');
      }
      
      const imagePath = decodeURIComponent(pathMatch[1]);
      const imageRef = ref(storage, imagePath);
      
      await deleteObject(imageRef);
      console.log('✅ Image deleted successfully');
    } catch (error) {
      console.error('❌ Error deleting image:', error);
      throw new Error(`Failed to delete image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Validate image file
   */
  validateImage(file: File): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    // Check file type
    if (!file.type.startsWith('image/')) {
      errors.push('File must be an image');
    }
    
    // Check file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      errors.push('File size must be less than 10MB');
    }
    
    // Check supported formats
    const supportedFormats = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!supportedFormats.includes(file.type)) {
      errors.push('Supported formats: JPEG, PNG, GIF, WebP');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

export const imageService = ImageService.getInstance();