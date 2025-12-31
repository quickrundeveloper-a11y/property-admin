#!/usr/bin/env node

/**
 * Firebase Connection Test
 * 
 * This script tests your Firebase configuration and connection
 */

const fs = require('fs');
const path = require('path');

// Read .env.local file manually
const envPath = path.join(process.cwd(), '.env.local');
const envVars = {};

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const lines = envContent.split('\n');
  
  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
      const [key, ...valueParts] = trimmed.split('=');
      const value = valueParts.join('=').replace(/^["']|["']$/g, '');
      envVars[key] = value;
    }
  });
}

console.log('🔥 Firebase Connection Test');
console.log('===========================\n');

// Check environment variables
const requiredEnvVars = [
  'NEXT_PUBLIC_FIREBASE_API_KEY',
  'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
  'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
  'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET',
  'NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
  'NEXT_PUBLIC_FIREBASE_APP_ID'
];

console.log('📋 Environment Variables Check:');
let allConfigured = true;

requiredEnvVars.forEach(envVar => {
  const value = envVars[envVar];
  const isConfigured = value && 
                      value !== '' && 
                      value !== 'demo_mode' && 
                      !value.includes('XXXXX') && 
                      value.length > 10;
  
  console.log(`   ${envVar}: ${isConfigured ? '✅' : '❌'} ${isConfigured ? 'OK' : 'NOT CONFIGURED'}`);
  
  if (!isConfigured) {
    allConfigured = false;
    if (value) {
      console.log(`      Current value: ${value.substring(0, 20)}${value.length > 20 ? '...' : ''}`);
    }
  }
});

console.log('\n🎯 Configuration Status:');
if (allConfigured) {
  console.log('✅ All Firebase environment variables are configured');
  console.log('✅ Ready to test Firebase connection');
  
  console.log('\n🔗 Firebase Project Info:');
  console.log(`   Project ID: ${envVars['NEXT_PUBLIC_FIREBASE_PROJECT_ID']}`);
  console.log(`   Auth Domain: ${envVars['NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN']}`);
  
  console.log('\n🧪 Next Steps:');
  console.log('1. Start your development server: npm run dev');
  console.log('2. Go to: http://localhost:3000');
  console.log('3. Try logging in with: quickrundeveloper@gmail.com / 123456');
  console.log('4. Check Firebase Console for user data');
  
} else {
  console.log('❌ Firebase is not properly configured');
  console.log('📝 You need to update your .env.local file with real Firebase values');
  
  console.log('\n🔧 How to fix:');
  console.log('1. Go to: https://console.firebase.google.com/');
  console.log('2. Select project: "property-app-48bab"');
  console.log('3. Go to Project Settings (gear icon)');
  console.log('4. Scroll to "Your apps" → Web app');
  console.log('5. Copy the config values');
  console.log('6. Update .env.local file');
  console.log('7. Replace XXXXX values with real values');
  
  console.log('\n📄 Example .env.local format:');
  console.log('NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDOCAbC123dEf456GhI789jKl012-MnO');
  console.log('NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=property-app-48bab.firebaseapp.com');
  console.log('NEXT_PUBLIC_FIREBASE_PROJECT_ID=property-app-48bab');
  console.log('NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=property-app-48bab.appspot.com');
  console.log('NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=987654321098');
  console.log('NEXT_PUBLIC_FIREBASE_APP_ID=1:987654321098:web:1a2b3c4d5e6f7g8h');
}

console.log('\n💡 Current Mode:');
if (allConfigured) {
  console.log('🔥 Firebase Mode - Full functionality enabled');
} else {
  console.log('🎭 Demo Mode - Limited functionality (fallback)');
  console.log('   Demo login: admin@property.com / admin123');
  console.log('   OR: quickrundeveloper@gmail.com / 123456');
}

console.log('\n📚 For detailed setup instructions, see: FIREBASE_SETUP.md');