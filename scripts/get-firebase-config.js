#!/usr/bin/env node

/**
 * Firebase Configuration Helper
 * 
 * This script helps you get your Firebase web app configuration
 * and update your .env.local file automatically.
 */

const fs = require('fs');
const path = require('path');

console.log('🔥 Firebase Configuration Helper');
console.log('================================\n');

console.log('To get your Firebase configuration:');
console.log('1. Go to: https://console.firebase.google.com/');
console.log('2. Select your project: "property-app-48bab"');
console.log('3. Click the gear icon (⚙️) → Project Settings');
console.log('4. Scroll down to "Your apps" section');
console.log('5. If you don\'t have a web app, click the "</>" icon to create one');
console.log('6. If you have a web app, click on it to see the config\n');

console.log('Your Firebase config should look like this:');
console.log('```javascript');
console.log('const firebaseConfig = {');
console.log('  apiKey: "AIzaSyD...",');
console.log('  authDomain: "property-app-48bab.firebaseapp.com",');
console.log('  projectId: "property-app-48bab",');
console.log('  storageBucket: "property-app-48bab.appspot.com",');
console.log('  messagingSenderId: "123456789012",');
console.log('  appId: "1:123456789012:web:abcdef123456"');
console.log('};');
console.log('```\n');

console.log('📝 Current .env.local status:');
const envPath = path.join(process.cwd(), '.env.local');

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  
  // Check if Firebase is configured
  const hasRealApiKey = envContent.includes('NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy') && 
                       !envContent.includes('XXXXX');
  
  if (hasRealApiKey) {
    console.log('✅ Firebase appears to be configured');
    
    // Extract current values
    const apiKeyMatch = envContent.match(/NEXT_PUBLIC_FIREBASE_API_KEY=(.+)/);
    const projectIdMatch = envContent.match(/NEXT_PUBLIC_FIREBASE_PROJECT_ID=(.+)/);
    
    if (apiKeyMatch && projectIdMatch) {
      console.log(`   API Key: ${apiKeyMatch[1].substring(0, 20)}...`);
      console.log(`   Project ID: ${projectIdMatch[1]}`);
    }
  } else {
    console.log('❌ Firebase not configured (placeholder values detected)');
    console.log('   Please update .env.local with your real Firebase config');
  }
} else {
  console.log('❌ .env.local file not found');
}

console.log('\n🔧 To update your configuration:');
console.log('1. Copy your Firebase config values');
console.log('2. Edit .env.local file');
console.log('3. Replace the XXXXX values with your real values');
console.log('4. Save the file');
console.log('5. Restart your development server: npm run dev\n');

console.log('🎯 Test credentials after setup:');
console.log('   Email: quickrundeveloper@gmail.com');
console.log('   Password: 123456\n');

console.log('💡 Need help? Check FIREBASE_SETUP.md for detailed instructions');