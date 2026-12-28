// lib/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";  // ✅ add Firestore

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase with error handling
let app;
let auth;
let analytics;
let db;  // ✅ declare db

try {
  console.log("Initializing Firebase...");
  app = initializeApp(firebaseConfig);
  console.log("Firebase app initialized:", app.name);

  auth = getAuth(app);
  console.log("Firebase Auth initialized");

  db = getFirestore(app);          // ✅ init Firestore
  console.log("Firestore initialized");

  if (typeof window !== "undefined") {
    analytics = getAnalytics(app);
    console.log("Firebase Analytics initialized");
  }

  if (auth) {
    console.log("Auth instance created successfully");
    console.log("Current user:", auth.currentUser);
  }

} catch (error) {
  console.error("🔥 Firebase initialization failed:", error);

  // Fallback initialization
  if (!app) {
    try {
      app = initializeApp(firebaseConfig);
      auth = getAuth(app);
      db = getFirestore(app);      // ✅ also init db in fallback
      console.log("Fallback auth & Firestore initialized");
    } catch (fallbackError) {
      console.error("🔥 Fallback initialization also failed:", fallbackError);
    }
  }
}

// ✅ now you export db as well
export { auth, analytics, db };
