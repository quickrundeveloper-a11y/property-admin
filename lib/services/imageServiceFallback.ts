// Fallback image service that stores images as base64 in Firestore
// This is a temporary solution while Firebase Storage rules are being configured

export interface ImageUploadResult {
  url: string;
  filename: string;
  size: number;
}

export class ImageServiceFallback {
  private static instance: ImageServiceFallback;
  
  public static getInstance(): ImageServiceFallback {
    if (!ImageServiceFallback.instance) {
      ImageServiceFallback.instance = new ImageServiceFallback();
    }
    return ImageServiceFallback.instance;
  }

  /**
   * Upload a single image as base64 (fallback method)
   */
  async uploadImage(file: File, propertyId: string): Promise<ImageUploadResult> {
    try {
      console.log('📤 Uploading image as base64 (fallback):', file.name);
      
      // Validate file
      const validation = this.validateImage(file);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(', '));
      }

      // Convert to base64
      const base64 = await this.convertFileToBase64(file);
      
      console.log('✅ Image converted to base64 successfully');
      
      return {
        url: base64,
        filename: file.name,
        size: file.size
      };
    } catch (error) {
      console.error('❌ Error uploading image (fallback):', error);
      throw new Error(`Failed to upload image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Upload multiple images as base64
   */
  async uploadImages(files: File[], propertyId: string): Promise<ImageUploadResult[]> {
    console.log('📤 Uploading', files.length, 'images as base64 (fallback)');
    
    const uploadPromises = files.map(file => this.uploadImage(file, propertyId));
    
    try {
      const results = await Promise.all(uploadPromises);
      console.log('✅ All images uploaded as base64 successfully');
      return results;
    } catch (error) {
      console.error('❌ Error uploading images (fallback):', error);
      throw error;
    }
  }

  /**
   * Convert file to base64
   */
  private convertFileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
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
    
    // Check file size (5MB limit for base64 to avoid Firestore limits)
    if (file.size > 5 * 1024 * 1024) {
      errors.push('File size must be less than 5MB for base64 storage');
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

  /**
   * Delete image (no-op for base64)
   */
  async deleteImage(imageUrl: string): Promise<void> {
    console.log('🗑️ Delete image (base64 - no action needed):', imageUrl.substring(0, 50) + '...');
    // No action needed for base64 images
  }
}

export const imageServiceFallback = ImageServiceFallback.getInstance();