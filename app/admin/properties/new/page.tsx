"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PropertyForm from "@/components/admin/PropertyForm";
import { PropertyFormData } from "@/lib/validations/property";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewPropertyPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (data: PropertyFormData) => {
    setIsLoading(true);
    try {
      console.log('🏠 Creating property...');
      console.log('📋 Property data:', {
        title: data.title,
        price: data.price,
        location: data.location,
        bedrooms: data.bedrooms,
        bathrooms: data.bathrooms,
        images: data.images?.length || 0
      });
      
      // Create the property with all data including base64 images
      const res = await fetch("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      console.log('📡 API Response:', result);

      if (result.success) {
        console.log('✅ Property created successfully with ID:', result.data.id);
        console.log('📊 Total properties now:', result.totalProperties);
        
        alert("Property created successfully!");
        router.push("/admin/properties");
      } else {
        console.error('❌ API Error:', result.error);
        alert("Failed to create property: " + (result.error || 'Unknown error'));
      }
    } catch (error) {
      console.error('❌ Network/Server error:', error);
      alert("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Link href="/admin/properties" className="flex items-center text-gray-600">
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Properties
      </Link>

      <PropertyForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
}
