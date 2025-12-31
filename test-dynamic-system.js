// Test Dynamic Property System
// This script tests if the dynamic system is working

const testSystem = async () => {
  console.log('🧪 Testing Dynamic Property System...\n');
  
  try {
    // Test 1: Check API endpoint
    console.log('1️⃣ Testing API endpoint...');
    const response = await fetch('http://localhost:3000/api/properties');
    const data = await response.json();
    
    if (data.success) {
      console.log(`✅ API working - Found ${data.data.properties.length} properties`);
      console.log(`📊 Data source: ${data.source || 'unknown'}`);
    } else {
      console.log('❌ API failed:', data.error);
    }
    
    // Test 2: Check properties page
    console.log('\n2️⃣ Testing properties page...');
    const pageResponse = await fetch('http://localhost:3000/properties');
    
    if (pageResponse.ok) {
      console.log('✅ Properties page accessible');
    } else {
      console.log('❌ Properties page failed');
    }
    
    // Test 3: Check admin panel
    console.log('\n3️⃣ Testing admin panel...');
    const adminResponse = await fetch('http://localhost:3000/admin');
    
    if (adminResponse.ok) {
      console.log('✅ Admin panel accessible');
    } else {
      console.log('❌ Admin panel failed');
    }
    
    console.log('\n🎉 System Test Complete!');
    console.log('\n📋 Next Steps:');
    console.log('1. Login to admin: quickrundeveloper@gmail.com / 123456');
    console.log('2. Add a property in admin panel');
    console.log('3. Check /properties page - new property should appear');
    console.log('4. (Optional) Add Firebase config for cloud storage');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n💡 Make sure server is running: npm run dev');
  }
};

// Run test
testSystem();