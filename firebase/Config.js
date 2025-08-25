import { initializeApp, getApps } from 'firebase/app';
import { 
  getAuth, 
  initializeAuth, 
  getReactNativePersistence, 
  signInWithEmailAndPassword 
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBrHWgxSCazFZaygFvFTfKalhYg4OLVFDs",
  authDomain: "rayslekaab.firebaseapp.com",
  projectId: "rayslekaab",
  storageBucket: "rayslekaab.appspot.com",
  messagingSenderId: "478336762235",
  appId: "1:478336762235:web:8cbe8d1ca867d8578ffdde"
};

// Initialize Firebase only if not already initialized
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize Firebase Auth with persistence if not already initialized
const auth = getAuth(app);
if (!auth) {
  initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage), // Set persistence to AsyncStorage
  });
}

// Initialize Firestore
const db = getFirestore(app);

// Export Firebase services
export { auth, signInWithEmailAndPassword, db };
