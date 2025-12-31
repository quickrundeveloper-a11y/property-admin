'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PropertyForm from '@/components/admin/PropertyForm';
import { PropertyFormData } from '@/lib/validations/property';
import { Property } from '@/types/property';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface EditPropertyPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditPropertyPage({ params }: EditPropertyPageProps) {
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingProperty, setIsLoadingProperty] = useState(true);
  const [propertyId, setPropertyId] = useState<string>('');
  const router = useRouter();

  useEffect(() => {
    const initializeParams = async () => {
      const { id } = await params;
      setPropertyId(id);
    };
    initializeParams();
  }, [params]);

  useEffect(() => {
    if (!propertyId) return;
    
    const fetchProperty = async () => {
      try {
        const response = await fetch(`/api/properties/${propertyId}`);
        const result = await response.json();

        if (result.success) {
          setProperty(result.data);
        } else {
          alert('Property not found');
          router.push('/admin/properties');
        }
      } catch (error) {
        console.error('Error fetching property:', error);
        alert('Failed to load property');
        router.push('/admin/properties');
      } finally {
        setIsLoadingProperty(false);
      }
    };

    fetchProperty();
  }, [propertyId, router]);

  const handleSubmit = async (data: PropertyFormData, imageFiles?: File[]) => {
    setIsLoading(true);
    try {
      console.log('🏠 Updating property with', imageFiles?.length || 0, 'new images');
      
      // If there are new image files, upload them first
      let newImageUrls: string[] = [];
      if (imageFiles && imageFiles.length > 0) {
        console.log('📤 Uploading', imageFiles.length, 'new images...');
        
        try {
          // Try Firebase Storage first
          console.log('🔥 Attempting Firebase Storage upload...');
          const { imageService } = await import('@/lib/services/imageService');
          const uploadResults = await imageService.uploadImages(imageFiles, propertyId);
          newImageUrls = uploadResults.map(result => result.url);
          
          console.log('✅ Firebase Storage upload successful:', newImageUrls);
          
        } catch (firebaseError) {
          console.warn('⚠️ Firebase Storage failed, trying base64 fallback...', firebaseError);
          
          try {
            // Fallback to base64 storage
            const { imageServiceFallback } = await import('@/lib/services/imageServiceFallback');
            const uploadResults = await imageServiceFallback.uploadImages(imageFiles, propertyId);
            newImageUrls = uploadResults.map(result => result.url);
            
            console.log('✅ Base64 fallback upload successful');
            
          } catch (fallbackError) {
            console.error('❌ Both Firebase Storage and base64 fallback failed:', fallbackError);
            alert('Failed to upload new images. Please try again.');
            return;
          }
        }
      }
      
      // Combine existing images with new images
      const allImages = [...(data.images || []), ...newImageUrls];
      
      // Update the property
      const response = await fetch(`/api/properties/${propertyId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          images: allImages,
        }),
      });

      const result = await response.json();

      if (result.success) {
        alert('Property updated successfully!');
        router.push('/admin/properties');
      } else {
        alert('Failed to update property: ' + (result.error || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error updating property:', error);
      alert('Failed to update property. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingProperty) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <span className="ml-2 text-gray-600">Loading property...</span>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900">Property not found</h3>
        <p className="text-gray-600">The property you're looking for doesn't exist.</p>
        <Link
          href="/admin/properties"
          className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          Back to Properties
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link
          href="/admin/properties"
          className="flex items-center text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Properties
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-gray-900">Edit Property</h1>
        <p className="text-gray-600">
          Update the details for "{property.title}".
        </p>
      </div>

      {/* Property Form */}
      <PropertyForm
        initialData={property}
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </div>
  );
}