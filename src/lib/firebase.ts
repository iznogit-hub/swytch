/**
 * SWYTCH OS - Firebase Fusion Configuration
 * Project: bubblepops-39e96
 * App ID: 861417216100392
 *
 * Provides modular Firebase Auth, Firestore, Analytics, and Storage
 * with offline IndexedDB persistence.
 */

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, Firestore, enableIndexedDbPersistence } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getStorage, FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyBnBntRTxKDssUGDJC33EzqGflb2MD7xzM',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'bubblepops-39e96.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'bubblepops-39e96',
  storageBucket:
    process.env.FIREBASE_STORAGE_BUCKET ||
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    'bubblepops-39e96.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '992553228672',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:992553228672:web:729f4ffd7e30fe4ca74965',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || 'G-NFCQMQ8NN5',
};

// Initialize Firebase singleton
export const firebaseApp: FirebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth: Auth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
export const db: Firestore = getFirestore(firebaseApp);
export const storage: FirebaseStorage = getStorage(firebaseApp);

// Google OAuth: request email and profile scopes
googleProvider.addScope('email');
googleProvider.addScope('profile');
// Force account picker so owner can switch Google accounts if needed
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Enable offline persistence in browser environments
if (typeof window !== 'undefined') {
  enableIndexedDbPersistence(db).catch((err) => {
    if (err.code === 'failed-precondition') {
      console.warn('[Firebase] Multiple tabs open; offline persistence limited to one tab.');
    } else if (err.code === 'unimplemented') {
      console.warn('[Firebase] Current browser does not support IndexedDB persistence.');
    }
  });

  // Initialize Analytics only in browser (uses measurementId G-NFCQMQ8NN5)
  isSupported().then((supported) => {
    if (supported) getAnalytics(firebaseApp);
  });
}