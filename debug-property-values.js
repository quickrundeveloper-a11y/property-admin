// Test script to check property values in the API
const testAPI = async () => {
  try {
    console.log('🔍 Testing API response...');
    
    const response = await fetch('http://localhost:3000/api/properties?limit=3');
    const data = await response.json();
    
    console.log('📊 API Response:', JSON.stringify(data, null, 2));
    
    if (data.success && data.data.properties) {
      console.log('\n🏠 Property Details:');
      data.data.properties.forEach((property, index) => {
        console.log(`\nProperty ${index + 1}:`);
        console.log(`- Title: ${property.title}`);
        console.log(`- Bedrooms: ${property.bedrooms} (type: ${typeof property.bedrooms})`);
        console.log(`- Bathrooms: ${property.bathrooms} (type: ${typeof property.bathrooms})`);
        console.log(`- Images: ${property.images ? property.images.length : 0} images`);
        console.log(`- Price: ${property.price}`);
        console.log(`- Location: ${property.location}`);
      });
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
};

// Run the test
testAPI();