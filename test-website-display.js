#!/usr/bin/env node

/**
 * Test Website Display Issue
 * 
 * This script helps debug why properties aren't showing on the website
 */

const fetch = require('node-fetch');

async function testWebsiteDisplay() {
  console.log('🔍 Testing Website Display Issue\n');

  console.log('❌ Current Problem:');
  console.log('- Properties visible in admin panel with correct bed/bath values');
  console.log('- Properties NOT showing on main website (localhost:3000)');
  console.log('- Home page not fetching properties from Firebase\n');

  console.log('🧪 Testing API Endpoint...');
  
  try {
    console.log('📡 Calling /api/properties...');
    const response = await fetch('http://localhost:3000/api/properties');
    
    if (!response.ok) {
      console.log(`❌ API Error: ${response.status} ${response.statusText}`);
      return;
    }
    
    const data = await response.json();
    console.log('✅ API Response received');
    console.log(`📊 Success: ${data.success}`);
    console.log(`📡 Data source: ${data.source}`);
    console.log(`🏠 Properties count: ${data.data?.properties?.length || 0}`);
    
    if (data.data?.properties?.length > 0) {
      console.log('\n📋 Properties found:');
      data.data.properties.forEach((prop, index) => {
        console.log(`${index + 1}. ${prop.title}`);
        console.log(`   Beds: ${prop.bedrooms || 'N/A'}, Baths: ${prop.bathrooms || 'N/A'}`);
        console.log(`   Location: ${prop.location}`);
        console.log(`   Status: ${prop.status}`);
      });
    } else {
      console.log('❌ No properties returned from API');
    }
    
  } catch (error) {
    console.log('❌ API Test Failed:', error.message);
    console.log('\n💡 Possible Issues:');
    console.log('1. Development server not running (npm run dev)');
    console.log('2. API endpoint not working');
    console.log('3. Firebase connection issue');
    console.log('4. CORS or network issue');
  }

  console.log('\n🔧 Debug Steps:');
  console.log('1. Check if server is running: npm run dev');
  console.log('2. Test API directly: http://localhost:3000/api/properties');
  console.log('3. Check browser console for errors');
  console.log('4. Verify Firebase connection');
  console.log('5. Check if home page is calling the API correctly');

  console.log('\n🎯 Expected Fix:');
  console.log('- Home page should fetch properties from /api/properties');
  console.log('- Properties should display with correct bed/bath values');
  console.log('- Same data as admin panel should appear on website');
}

testWebsiteDisplay();