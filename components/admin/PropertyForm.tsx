'use client';

import { useForm, useFieldArray, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { propertyFormSchema, PropertyFormData } from '@/lib/validations/property';
import { Property } from '@/types/property';
import { useState } from 'react';
import { Plus, X, Upload, Loader2 } from 'lucide-react';

interface PropertyFormProps {
  initialData?: Property;
  onSubmit: (data: PropertyFormData) => Promise<void>;
  isLoading?: boolean;
}

export default function PropertyForm({ initialData, onSubmit, isLoading = false }: PropertyFormProps) {
  const [imagePreviews, setImagePreviews] = useState<string[]>(initialData?.images || []);
  const [uploadingImages, setUploadingImages] = useState<boolean>(false);

  const form = useForm<PropertyFormData>({
    resolver: zodResolver(propertyFormSchema),
    defaultValues: initialData ? {
      title: initialData.title,
      description: initialData.description,
      price: initialData.price,
      location: initialData.location,
      bedrooms: initialData.bedrooms,
      bathrooms: initialData.bathrooms,
      area: initialData.area,
      propertyType: initialData.propertyType,
      status: initialData.status,
      amenities: initialData.amenities || [],
      features: initialData.features || [],
      contactInfo: initialData.contactInfo,
      images: initialData.images || [],
    } : {
      title: '',
      description: '',
      price: 100000,
      location: '',
      bedrooms: 1,
      bathrooms: 1,
      area: 1000,
      propertyType: 'apartment' as const,
      status: 'available' as const,
      amenities: [] as string[],
      features: [] as string[],
      contactInfo: { name: '', phone: '', email: '' },
      images: [] as string[],
    },
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = form;

  // Workaround for TypeScript useFieldArray typing issue
  const amenityFieldArray = (useFieldArray as any)({
    control,
    name: 'amenities',
  });
  
  const featureFieldArray = (useFieldArray as any)({
    control,
    name: 'features',
  });

  const { fields: amenityFields, append: appendAmenity, remove: removeAmenity } = amenityFieldArray;
  const { fields: featureFields, append: appendFeature, remove: removeFeature } = featureFieldArray;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    console.log('📸 Selected files:', files.length);
    
    // Set uploading state
    setUploadingImages(true);
    
    try {
      // Convert all files to base64 immediately
      const base64Promises = files.map(file => {
        return new Promise<string>((resolve, reject) => {
          // Validate file
          if (!file.type.startsWith('image/')) {
            reject(new Error(`Invalid file type: ${file.type}`));
            return;
          }
          
          // Validate file size (5MB limit for base64)
          if (file.size > 5 * 1024 * 1024) {
            reject(new Error(`File too large: ${file.name}`));
            return;
          }

          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = () => reject(new Error(`Failed to read file: ${file.name}`));
          reader.readAsDataURL(file);
        });
      });

      console.log('🔄 Converting images to base64...');
      const base64Images = await Promise.all(base64Promises);
      console.log('✅ All images converted to base64 successfully');
      
      // Add to previews and update form data
      setImagePreviews(prev => [...prev, ...base64Images]);
      
      // Update the form's images field directly
      const currentImages = form.getValues('images') || [];
      form.setValue('images', [...currentImages, ...base64Images]);
      
      console.log(`📊 Total images now: ${currentImages.length + base64Images.length}`);
      
    } catch (error) {
      console.error('❌ Error processing images:', error);
      alert(`Failed to process images: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setUploadingImages(false);
    }

    // Clear the input so the same file can be selected again
    e.target.value = '';
  };

  const removeImage = (index: number) => {
    console.log('🗑️ Removing image at index:', index);
    
    // Remove from previews
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setImagePreviews(newPreviews);
    
    // Update form data
    form.setValue('images', newPreviews);
    
    console.log(`📊 Images remaining: ${newPreviews.length}`);
  };

  const onFormSubmit: SubmitHandler<PropertyFormData> = async (data) => {
    console.log('📝 Submitting form with', data.images?.length || 0, 'images');
    
    try {
      setUploadingImages(true);
      
      console.log('📋 Form data:', {
        ...data,
        images: data.images?.map((img, i) => `Image ${i + 1} (${img.substring(0, 50)}...)`) || []
      });
      
      // Submit form data directly (images are already base64)
      await onSubmit(data);
      
      console.log('✅ Property submitted successfully');
      
    } catch (error) {
      console.error('❌ Error submitting form:', error);
      
      // Show more detailed error message
      if (error instanceof Error) {
        alert(`Failed to save property: ${error.message}`);
      } else {
        alert('Failed to save property. Please check the console for details.');
      }
    } finally {
      setUploadingImages(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8">
      {/* Basic Information */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">Basic Information</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Property Title *
            </label>
            <input
              type="text"
              {...register('title')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Beautiful 3BR Apartment in Downtown"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Description *
            </label>
            <textarea
              {...register('description')}
              rows={4}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Describe the property features, location, and amenities..."
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700">
              Price ($) *
            </label>
            <input
              type="number"
              {...register('price', { valueAsNumber: true })}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="500000"
            />
            {errors.price && (
              <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700">
              Location *
            </label>
            <input
              type="text"
              {...register('location')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="123 Main St, City, State"
            />
            {errors.location && (
              <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="propertyType" className="block text-sm font-medium text-gray-700">
              Property Type *
            </label>
            <select
              {...register('propertyType')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select type</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="condo">Condo</option>
              <option value="townhouse">Townhouse</option>
            </select>
            {errors.propertyType && (
              <p className="mt-1 text-sm text-red-600">{errors.propertyType.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700">
              Status *
            </label>
            <select
              {...register('status')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select status</option>
              <option value="available">Available</option>
              <option value="pending">Pending</option>
              <option value="sold">Sold</option>
            </select>
            {errors.status && (
              <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Property Details */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">Property Details</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700">
              Bedrooms *
            </label>
            <input
              type="number"
              {...register('bedrooms', { valueAsNumber: true })}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              min="0"
              placeholder="1"
            />
            {errors.bedrooms && (
              <p className="mt-1 text-sm text-red-600">{errors.bedrooms.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700">
              Bathrooms *
            </label>
            <input
              type="number"
              step="0.5"
              {...register('bathrooms', { valueAsNumber: true })}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              min="0"
              placeholder="1"
            />
            {errors.bathrooms && (
              <p className="mt-1 text-sm text-red-600">{errors.bathrooms.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="area" className="block text-sm font-medium text-gray-700">
              Area (sq ft) *
            </label>
            <input
              type="number"
              {...register('area', { valueAsNumber: true })}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              min="1"
            />
            {errors.area && (
              <p className="mt-1 text-sm text-red-600">{errors.area.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">Property Images</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Images ({imagePreviews.length} selected)
          </label>
          <div className="flex items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                {uploadingImages ? (
                  <>
                    <Loader2 className="w-8 h-8 mb-4 text-blue-500 animate-spin" />
                    <p className="mb-2 text-sm text-blue-600">
                      <span className="font-semibold">Uploading images...</span>
                    </p>
                  </>
                ) : (
                  <>
                    <Upload className="w-8 h-8 mb-4 text-gray-500" />
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  </>
                )}
              </div>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                disabled={uploadingImages}
              />
            </label>
          </div>
        </div>

        {imagePreviews.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {imagePreviews.map((preview, index) => (
              <div key={index} className="relative">
                <img
                  src={preview}
                  alt={`Preview ${index + 1}`}
                  className="h-24 w-full object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Amenities */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">Amenities</h2>
        <div className="space-y-3">
          {amenityFields.map((field: any, index: number) => (
            <div key={field.id} className="flex items-center space-x-2">
              <input
                {...register(`amenities.${index}`)}
                className="flex-1 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Swimming Pool, Gym, Parking"
              />
              <button
                type="button"
                onClick={() => removeAmenity(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => appendAmenity('')}
            className="flex items-center text-blue-600 hover:text-blue-800"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Amenity
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">Features</h2>
        <div className="space-y-3">
          {featureFields.map((field: any, index: number) => (
            <div key={field.id} className="flex items-center space-x-2">
              <input
                {...register(`features.${index}`)}
                className="flex-1 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Hardwood Floors, Updated Kitchen, City View"
              />
              <button
                type="button"
                onClick={() => removeFeature(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => appendFeature('')}
            className="flex items-center text-blue-600 hover:text-blue-800"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Feature
          </button>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">Contact Information</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="contactInfo.name" className="block text-sm font-medium text-gray-700">
              Contact Name *
            </label>
            <input
              type="text"
              {...register('contactInfo.name')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="John Doe"
            />
            {errors.contactInfo?.name && (
              <p className="mt-1 text-sm text-red-600">{errors.contactInfo.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="contactInfo.phone" className="block text-sm font-medium text-gray-700">
              Phone Number *
            </label>
            <input
              type="tel"
              {...register('contactInfo.phone')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="(555) 123-4567"
            />
            {errors.contactInfo?.phone && (
              <p className="mt-1 text-sm text-red-600">{errors.contactInfo.phone.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="contactInfo.email" className="block text-sm font-medium text-gray-700">
              Email Address *
            </label>
            <input
              type="email"
              {...register('contactInfo.email')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="john@example.com"
            />
            {errors.contactInfo?.email && (
              <p className="mt-1 text-sm text-red-600">{errors.contactInfo.email.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end space-x-3">
        <button
          type="button"
          className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading || uploadingImages}
          className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          {(isLoading || uploadingImages) && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {uploadingImages ? 'Uploading Images...' : (initialData ? 'Update Property' : 'Create Property')}
        </button>
      </div>
    </form>
  );
}