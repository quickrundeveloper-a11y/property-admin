// Check property data structure
console.log('🔍 Checking Property Data Structure...\n');

async function checkPropertyData() {
  try {
    const response = await fetch('http://localhost:3001/api/properties');
    const data = await response.json();
    
    if (data.success && data.data.properties.length > 0) {
      console.log(`✅ Found ${data.data.properties.length} properties\n`);
      
      // Check first property structure
      const firstProperty = data.data.properties[0];
      console.log('📋 First Property Structure:');
      console.log('Title:', firstProperty.title);
      console.log('Price:', firstProperty.price);
      console.log('Bedrooms:', firstProperty.bedrooms);
      console.log('Bathrooms:', firstProperty.bathrooms);
      console.log('Images:', firstProperty.images ? firstProperty.images.length : 0, 'images');
      console.log('Amenities:', firstProperty.amenities ? firstProperty.amenities.length : 0, 'amenities');
      console.log('Features:', firstProperty.features ? firstProperty.features.length : 0, 'features');
      
      if (firstProperty.amenities && firstProperty.amenities.length > 0) {
        console.log('  Amenities:', firstProperty.amenities);
      } else {
        console.log('  ❌ No amenities found');
      }
      
      if (firstProperty.features && firstProperty.features.length > 0) {
        console.log('  Features:', firstProperty.features);
      } else {
        console.log('  ❌ No features found');
      }
      
    } else {
      console.log('❌ No properties found');
    }
    
  } catch (error) {
    console.log('❌ Error:', error.message);
  }
}

checkPropertyData();