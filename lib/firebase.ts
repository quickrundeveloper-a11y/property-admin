import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDfg4DCiUxCsAuDoReJJlPIZLRwrWpZYe4",
  authDomain: "property-app-48bab.firebaseapp.com",
  projectId: "property-app-48bab",
  storageBucket: "property-app-48bab.firebasestorage.app",
  messagingSenderId: "615619120794",
  appId: "1:615619120794:web:29fc63b2d50b581c401923",
};

// Check if we're in browser environment
const isBrowser = typeof window !== 'undefined';

// Initialize Firebase only in browser environment
let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

if (isBrowser) {
  try {
    // Initialize Firebase only if it hasn't been initialized already
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
    
    // Initialize Firebase services
    auth = getAuth(app);
    db = getFirestore(app);
    storage = getStorage(app);
    
    console.log('🔥 Firebase initialized successfully');
  } catch (error) {
    console.error('Firebase initialization error:', error);
    app = null;
    auth = null;
    db = null;
    storage = null;
  }
}

export { auth, db, storage };
export default app;