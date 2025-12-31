// Test script to verify admin panel functionality
console.log('🧪 Testing Admin Panel Functionality...\n');

// Test 1: Check if admin panel loads
console.log('1. Testing admin panel access...');
fetch('http://localhost:3001/admin')
  .then(response => {
    if (response.ok) {
      console.log('✅ Admin panel loads successfully');
    } else {
      console.log('❌ Admin panel failed to load:', response.status);
    }
  })
  .catch(error => {
    console.log('❌ Admin panel access error:', error.message);
  });

// Test 2: Check API endpoints
console.log('2. Testing API endpoints...');
fetch('http://localhost:3001/api/properties')
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      console.log('✅ Properties API working, found', data.data?.properties?.length || 0, 'properties');
    } else {
      console.log('❌ Properties API error:', data.error);
    }
  })
  .catch(error => {
    console.log('❌ API error:', error.message);
  });

// Test 3: Check property form page
console.log('3. Testing property form page...');
fetch('http://localhost:3001/admin/properties/new')
  .then(response => {
    if (response.ok) {
      console.log('✅ Property form page loads successfully');
    } else {
      console.log('❌ Property form page failed to load:', response.status);
    }
  })
  .catch(error => {
    console.log('❌ Property form page error:', error.message);
  });

console.log('\n🔍 Test completed. Check results above.');