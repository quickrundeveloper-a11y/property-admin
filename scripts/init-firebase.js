// Firebase Initialization Script
// This script helps set up the Firebase Firestore collection

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, getDocs } = require('firebase/firestore');

async function initializeFirebase() {
  try {
    console.log('🔥 Initializing Firebase...');
    
    // Load environment variables
    require('dotenv').config({ path: '.env.local' });
    
    // Check if Firebase config is available
    const firebaseConfig = {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    };
    
    // Validate configuration
    if (!firebaseConfig.apiKey || firebaseConfig.apiKey.includes('XXXXX')) {
      console.log('⚠️  Firebase configuration not complete');
      console.log('📝 Please update your .env.local file with real Firebase credentials');
      console.log('🔗 Get them from: https://console.firebase.google.com/');
      console.log('');
      console.log('✅ System will work in local mode until Firebase is configured');
      return;
    }
    
    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    
    console.log('✅ Firebase initialized successfully');
    console.log(`📊 Project ID: ${firebaseConfig.projectId}`);
    
    // Check if properties collection exists
    const propertiesRef = collection(db, 'properties');
    const existingProperties = await getDocs(propertiesRef);
    
    if (existingProperties.size > 0) {
      console.log(`📋 Properties collection already exists with ${existingProperties.size} properties`);
    } else {
      console.log('📝 Properties collection will be created automatically when first property is added');
    }
    
    console.log('');
    console.log('🎉 Firebase setup complete!');
    console.log('🚀 Your admin panel is ready to create properties in Firebase!');
    console.log('');
    console.log('🔗 Next steps:');
    console.log('1. Restart your server: npm run dev');
    console.log('2. Login to admin: quickrundeveloper@gmail.com / 123456');
    console.log('3. Go to: /admin/properties/new');
    console.log('4. Add a property - it will be saved to Firebase Firestore!');
    console.log('5. Check /properties page to see the new property');
    
  } catch (error) {
    console.error('❌ Error initializing Firebase:', error.message);
    
    if (error.code === 'permission-denied') {
      console.log('🔒 Permission denied - check Firestore rules');
    } else if (error.code === 'not-found') {
      console.log('🔍 Project not found - check project ID');
    } else {
      console.log('💡 Make sure:');
      console.log('  - Firebase project exists');
      console.log('  - Firestore is enabled');
      console.log('  - Authentication is enabled');
      console.log('  - .env.local has correct credentials');
    }
  }
}

// Run initialization
initializeFirebase();