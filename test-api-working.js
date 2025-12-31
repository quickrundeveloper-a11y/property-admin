// Test if the API is working correctly
console.log('🧪 TESTING API FUNCTIONALITY\n');

async function testAPI() {
  try {
    console.log('🔍 Testing GET /api/properties...');
    
    const response = await fetch('http://localhost:3000/api/properties');
    const data = await response.json();
    
    console.log('📡 Response status:', response.status);
    console.log('📋 Response data:', JSON.stringify(data, null, 2));
    
    if (data.success) {
      console.log('✅ API is working correctly');
      console.log(`📊 Found ${data.data.properties.length} properties`);
      
      if (data.data.properties.length > 0) {
        console.log('🏠 Sample property:', {
          id: data.data.properties[0].id,
          title: data.data.properties[0].title,
          price: data.data.properties[0].price,
          bedrooms: data.data.properties[0].bedrooms,
          bathrooms: data.data.properties[0].bathrooms,
          images: data.data.properties[0].images?.length || 0
        });
      }
    } else {
      console.error('❌ API returned error:', data.error);
    }
    
  } catch (error) {
    console.error('❌ Network error:', error.message);
    console.log('💡 Make sure the server is running: npm run dev');
  }
}

// Test property creation
async function testPropertyCreation() {
  try {
    console.log('\n🏗️ Testing property creation...');
    
    const testProperty = {
      title: "API Test Property",
      description: "This is a test property created via API",
      price: 250000,
      location: "Test Location, Test City",
      bedrooms: 2,
      bathrooms: 1,
      area: 1200,
      propertyType: "apartment",
      status: "available",
      amenities: ["Test Amenity"],
      features: ["Test Feature"],
      contactInfo: {
        name: "Test Agent",
        phone: "(555) 000-0000",
        email: "test@example.com"
      },
      images: []
    };
    
    const response = await fetch('http://localhost:3000/api/properties', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testProperty)
    });
    
    const result = await response.json();
    
    console.log('📡 Creation response status:', response.status);
    console.log('📋 Creation response:', JSON.stringify(result, null, 2));
    
    if (result.success) {
      console.log('✅ Property creation successful!');
      console.log('🆔 New property ID:', result.data.id);
      console.log('📊 Total properties:', result.totalProperties);
    } else {
      console.error('❌ Property creation failed:', result.error);
    }
    
  } catch (error) {
    console.error('❌ Property creation error:', error.message);
  }
}

// Run tests
console.log('🚀 Starting API tests...\n');

testAPI().then(() => {
  return testPropertyCreation();
}).then(() => {
  console.log('\n✅ All tests completed!');
  console.log('💡 If tests passed, the API is working correctly.');
  console.log('💡 If tests failed, check server logs and ensure npm run dev is running.');
}).catch(error => {
  console.error('❌ Test suite failed:', error);
});