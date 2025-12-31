// Add a test property with amenities and features
console.log('🏠 Adding Test Property with Amenities & Features...\n');

async function addTestProperty() {
  try {
    const testProperty = {
      title: "Luxury Villa with Pool",
      description: "Beautiful 4BHK villa with modern amenities and premium features. Perfect for families looking for comfort and luxury.",
      price: 2500000,
      location: "Sector 15, Noida",
      bedrooms: 4,
      bathrooms: 3,
      area: 2500,
      propertyType: "house",
      status: "available",
      amenities: [
        "Swimming Pool",
        "Gym",
        "Parking",
        "Security",
        "Garden"
      ],
      features: [
        "Modular Kitchen",
        "Marble Flooring",
        "Balcony",
        "Air Conditioning"
      ],
      contactInfo: {
        name: "Rajesh Kumar",
        phone: "+91-9876543210",
        email: "rajesh@example.com"
      },
      images: []
    };

    console.log('📤 Sending property data...');
    const response = await fetch('http://localhost:3001/api/properties', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testProperty)
    });

    const result = await response.json();
    
    if (result.success) {
      console.log('✅ Test property added successfully!');
      console.log('🏠 Property:', testProperty.title);
      console.log('🏷️ Amenities:', testProperty.amenities.join(', '));
      console.log('⭐ Features:', testProperty.features.join(', '));
      console.log('\n🌐 Now check your website:');
      console.log('   Main: http://localhost:3001/');
      console.log('   Properties: http://localhost:3001/properties');
    } else {
      console.log('❌ Failed to add property:', result.error);
    }
    
  } catch (error) {
    console.log('❌ Error:', error.message);
  }
}

addTestProperty();