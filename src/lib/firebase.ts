// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// IMPORTANT: Replace the values below with your own Firebase project's configuration
// You can find this in your project's settings on the Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyBp2tDMXgD2kLeh39sV8SgMvY8fZZGfUv8",
  authDomain: "app-pro-373a2.firebaseapp.com",
  projectId: "app-pro-373a2",
  storageBucket: "app-pro-373a2.appspot.com",
  messagingSenderId: "598463548982",
  appId: "1:598463548982:web:736171f13b6245084931a3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
