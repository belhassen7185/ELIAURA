// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// IMPORTANT: Replace the values below with your own Firebase project's configuration
// You can find this in your project's settings on the Firebase Console
const firebaseConfig = {
  "projectId": "eliaura",
  "appId": "1:234403797984:web:7786ee1ab383bd19cf6985",
  "storageBucket": "eliaura.firebasestorage.app",
  "apiKey": "AIzaSyCJwgNMqhkcZAaTlUNAoawhClnA1uSZV0E",
  "authDomain": "eliaura.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "234403797984"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
