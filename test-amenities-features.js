// Test amenities and features display
console.log('🏠 Testing Amenities & Features Display...\n');

async function testAmenitiesFeatures() {
  try {
    // Check if properties have amenities and features
    const response = await fetch('http://localhost:3001/api/properties');
    const data = await response.json();
    
    if (data.success) {
      console.log(`✅ Found ${data.data.properties.length} properties\n`);
      
      let propertiesWithAmenities = 0;
      let propertiesWithFeatures = 0;
      
      data.data.properties.forEach((property, index) => {
        if (property.amenities && property.amenities.length > 0) {
          propertiesWithAmenities++;
          if (index < 3) { // Show first 3 properties with amenities
            console.log(`🏷️ ${property.title}:`);
            console.log(`   Amenities: ${property.amenities.join(', ')}`);
          }
        }
        
        if (property.features && property.features.length > 0) {
          propertiesWithFeatures++;
          if (index < 3) { // Show first 3 properties with features
            console.log(`   Features: ${property.features.join(', ')}`);
          }
        }
      });
      
      console.log(`\n📊 Summary:`);
      console.log(`   Properties with Amenities: ${propertiesWithAmenities}/${data.data.properties.length}`);
      console.log(`   Properties with Features: ${propertiesWithFeatures}/${data.data.properties.length}`);
      
      console.log(`\n🌐 Check your website now:`);
      console.log(`   Main: http://localhost:3001/`);
      console.log(`   Properties: http://localhost:3001/properties`);
      console.log(`   Property Detail: http://localhost:3001/properties/${data.data.properties[0].id}`);
      
    } else {
      console.log('❌ Failed to fetch properties');
    }
    
  } catch (error) {
    console.log('❌ Error:', error.message);
  }
}

testAmenitiesFeatures();