#!/usr/bin/env node

/**
 * Debug Property Data
 * 
 * This script helps debug the bedrooms/bathrooms issue
 */

console.log('🔍 Debugging Property Data Issue\n');

console.log('❌ Current Problem:');
console.log('- All properties showing "0 Beds" and "0 Baths"');
console.log('- Bedrooms and bathrooms data not displaying correctly\n');

console.log('🔍 Possible Causes:');
console.log('1. Form not saving bedrooms/bathrooms values');
console.log('2. Data type conversion issue (string vs number)');
console.log('3. Firebase saving null/undefined values');
console.log('4. Display component not reading correct fields\n');

console.log('🧪 Debug Steps:');
console.log('1. Check Firebase Console → properties collection');
console.log('2. Look at a property document');
console.log('3. Check if bedrooms/bathrooms fields exist');
console.log('4. Check if values are numbers or strings');
console.log('5. Check if values are 0, null, or undefined\n');

console.log('🔧 Likely Fixes Needed:');
console.log('1. Fix form number input conversion');
console.log('2. Ensure proper validation in schema');
console.log('3. Add default values for bedrooms/bathrooms');
console.log('4. Fix display component to handle edge cases\n');

console.log('📊 Expected Property Data Structure:');
console.log('{');
console.log('  "title": "Property Name",');
console.log('  "bedrooms": 3,        // ← Should be number, not 0');
console.log('  "bathrooms": 2,       // ← Should be number, not 0');
console.log('  "area": 1500,');
console.log('  "price": 500000,');
console.log('  "propertyType": "house",');
console.log('  "status": "available",');
console.log('  "location": "City, State",');
console.log('  "description": "...",');
console.log('  "contactInfo": {...},');
console.log('  "images": [...],');
console.log('  "amenities": [...],');
console.log('  "features": [...]');
console.log('}\n');

console.log('🚀 Next Steps:');
console.log('1. Check Firebase Console for actual data');
console.log('2. Test adding a new property with specific bed/bath values');
console.log('3. Verify form is sending correct data to API');
console.log('4. Fix any data conversion issues found\n');

console.log('💡 Quick Test:');
console.log('- Add a property with 3 bedrooms, 2 bathrooms');
console.log('- Check if it saves correctly in Firebase');
console.log('- Check if it displays correctly on website');