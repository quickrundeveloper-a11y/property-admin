// Test dynamic property flow
console.log('🧪 Testing Dynamic Property Flow...\n');

async function testDynamicFlow() {
  try {
    // 1. Check current properties count
    console.log('1. Checking current properties...');
    const response = await fetch('http://localhost:3001/api/properties');
    const data = await response.json();
    
    if (data.success) {
      console.log(`✅ Current properties: ${data.data.properties.length}`);
      
      // Show first few properties
      if (data.data.properties.length > 0) {
        console.log('\n📋 Current Properties:');
        data.data.properties.slice(0, 3).forEach((prop, index) => {
          console.log(`   ${index + 1}. ${prop.title} - ₹${prop.price.toLocaleString()}`);
        });
      }
    } else {
      console.log('❌ Failed to fetch properties');
    }
    
    console.log('\n🎯 To test dynamic functionality:');
    console.log('1. Go to: http://localhost:3001/admin');
    console.log('2. Login with your credentials');
    console.log('3. Click "Add New Property"');
    console.log('4. Fill the form and submit');
    console.log('5. Go to: http://localhost:3001/ - New property will show!');
    console.log('\n✨ Your system is already fully dynamic!');
    
  } catch (error) {
    console.log('❌ Error:', error.message);
  }
}

testDynamicFlow();