// Server-side Firebase configuration for API routes
import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';

// Firebase configuration (same as client-side)
const firebaseConfig = {
  apiKey: "AIzaSyDfg4DCiUxCsAuDoReJJlPIZLRwrWpZYe4",
  authDomain: "property-app-48bab.firebaseapp.com",
  projectId: "property-app-48bab",
  storageBucket: "property-app-48bab.firebasestorage.app",
  messagingSenderId: "615619120794",
  appId: "1:615619120794:web:29fc63b2d50b581c401923",
};

// Initialize Firebase for server-side use
let serverApp: FirebaseApp | null = null;
let serverDb: Firestore | null = null;

try {
  // Initialize Firebase only if it hasn't been initialized already
  serverApp = getApps().find(app => app.name === '[DEFAULT]') || initializeApp(firebaseConfig);
  serverDb = getFirestore(serverApp);
  console.log('🔥 Server-side Firebase initialized successfully');
} catch (error) {
  console.error('❌ Server-side Firebase initialization error:', error);
  serverApp = null;
  serverDb = null;
}

export { serverDb };
export default serverApp;