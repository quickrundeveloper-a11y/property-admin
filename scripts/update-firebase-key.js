#!/usr/bin/env node

/**
 * Firebase API Key Updater
 * 
 * This script helps you update the Firebase API key in .env.local
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🔥 Firebase API Key Updater');
console.log('============================\n');

console.log('This script will help you update your Firebase API key in .env.local');
console.log('Make sure you have copied your real API key from Firebase Console.\n');

rl.question('Enter your Firebase API key (starts with AIzaSy...): ', (apiKey) => {
  if (!apiKey || apiKey.trim() === '') {
    console.log('❌ No API key provided. Exiting...');
    rl.close();
    return;
  }

  apiKey = apiKey.trim();

  // Validate API key format
  if (!apiKey.startsWith('AIzaSy') || apiKey.length < 30) {
    console.log('❌ Invalid API key format. Firebase API keys start with "AIzaSy" and are longer.');
    console.log('   Example: AIzaSyDOCAbC123dEf456GhI789jKl012-MnO');
    rl.close();
    return;
  }

  // Check if it's still a placeholder
  if (apiKey.includes('XXXXX') || apiKey.includes('_YOUR_') || apiKey.includes('_REAL_')) {
    console.log('❌ This looks like a placeholder key. Please use your actual Firebase API key.');
    rl.close();
    return;
  }

  // Update .env.local file
  const envPath = path.join(process.cwd(), '.env.local');
  
  if (!fs.existsSync(envPath)) {
    console.log('❌ .env.local file not found!');
    rl.close();
    return;
  }

  try {
    let envContent = fs.readFileSync(envPath, 'utf8');
    
    // Replace the API key line
    const apiKeyRegex = /NEXT_PUBLIC_FIREBASE_API_KEY=.*/;
    const newApiKeyLine = `NEXT_PUBLIC_FIREBASE_API_KEY=${apiKey}`;
    
    if (apiKeyRegex.test(envContent)) {
      envContent = envContent.replace(apiKeyRegex, newApiKeyLine);
      fs.writeFileSync(envPath, envContent);
      
      console.log('✅ Firebase API key updated successfully!');
      console.log(`   New key: ${apiKey.substring(0, 20)}...`);
      console.log('\n🚀 Next steps:');
      console.log('1. Restart your development server: npm run dev');
      console.log('2. Test login with: quickrundeveloper@gmail.com / 123456');
      console.log('3. Run: node scripts/test-firebase-connection.js');
      
    } else {
      console.log('❌ Could not find NEXT_PUBLIC_FIREBASE_API_KEY in .env.local');
      console.log('   Please add this line manually:');
      console.log(`   ${newApiKeyLine}`);
    }
    
  } catch (error) {
    console.error('❌ Error updating .env.local:', error.message);
  }

  rl.close();
});

console.log('💡 To get your API key:');
console.log('1. Go to: https://console.firebase.google.com/');
console.log('2. Select project: "property-app-48bab"');
console.log('3. Click gear icon → Project Settings');
console.log('4. Scroll to "Your apps" → Web app');
console.log('5. Copy the apiKey value\n');