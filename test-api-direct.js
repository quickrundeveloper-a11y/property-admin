#!/usr/bin/env node

/**
 * Test API Direct
 * 
 * This script tests the API endpoint directly
 */

console.log('🧪 Testing API Endpoint Directly\n');

console.log('🔍 Issue Analysis:');
console.log('- Properties visible in admin panel ✅');
console.log('- Properties NOT showing on website ❌');
console.log('- Need to test if API is working\n');

console.log('📡 API Test Instructions:');
console.log('1. Make sure server is running: npm run dev');
console.log('2. Open browser and go to: http://localhost:3000/api/properties');
console.log('3. Check if you see JSON response with properties');
console.log('4. Look for "success": true and properties array\n');

console.log('🔧 Expected API Response:');
console.log('{');
console.log('  "success": true,');
console.log('  "data": {');
console.log('    "properties": [');
console.log('      {');
console.log('        "id": "...",');
console.log('        "title": "Property Name",');
console.log('        "bedrooms": 4,');
console.log('        "bathrooms": 2,');
console.log('        "price": 500000,');
console.log('        "location": "...",');
console.log('        "...": "..."');
console.log('      }');
console.log('    ],');
console.log('    "pagination": {...}');
console.log('  },');
console.log('  "source": "firebase"');
console.log('}\n');

console.log('❌ If API Returns Empty:');
console.log('- Check Firebase Firestore rules');
console.log('- Verify properties collection exists');
console.log('- Check server-side Firebase configuration');
console.log('- Look at server console for errors\n');

console.log('❌ If API Returns Error:');
console.log('- Check server console for error messages');
console.log('- Verify Firebase credentials are correct');
console.log('- Check if Firestore rules allow reading\n');

console.log('✅ If API Works But Website Doesn\'t:');
console.log('- Check browser console for JavaScript errors');
console.log('- Verify home page is calling fetchProperties()');
console.log('- Check if properties state is being set correctly\n');

console.log('🚀 Quick Debug Steps:');
console.log('1. Test API: http://localhost:3000/api/properties');
console.log('2. Check browser console on home page');
console.log('3. Look for fetch errors or JavaScript errors');
console.log('4. Verify properties array is not empty\n');

console.log('💡 Most Likely Issues:');
console.log('- Firestore security rules blocking read access');
console.log('- Server-side Firebase configuration issue');
console.log('- API endpoint returning empty results');
console.log('- Client-side fetch error or state issue');