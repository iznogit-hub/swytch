/**
 * SWYTCH OS - Firebase Fusion Configuration
 * App ID: 861417216100392
 * 
 * Provides modular Firebase Auth, Firestore, and Analytics with offline IndexedDB persistence.
 */

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, Firestore, enableIndexedDbPersistence } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyFakeKeyForSwytchOSDev861417216100392',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'swytch-os-861417216100392.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'swytch-os-861417216100392',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'swytch-os-861417216100392.appspot.com',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '861417216100',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:861417216100:web:9b9f9392c0199',
};

// Initialize Firebase singleton
export const firebaseApp: FirebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth: Auth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
export const db: Firestore = getFirestore(firebaseApp);

// Enable offline persistence in browser environments
if (typeof window !== 'undefined') {
  enableIndexedDbPersistence(db).catch((err) => {
    if (err.code === 'failed-precondition') {
      // Multiple tabs open, persistence can only be enabled in one tab at a time.
      console.warn('[Firebase] Multiple tabs open; offline persistence limited to one tab.');
    } else if (err.code === 'unimplemented') {
      // The current browser does not support all features required to enable persistence
      console.warn('[Firebase] Current browser environment does not support IndexedDB persistence.');
    }
  });
}