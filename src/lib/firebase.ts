// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCSM7wkXCmZSkj-ka7A9oTSABC_LNcpUHI",
  authDomain: "eliaura-app.firebaseapp.com",
  projectId: "eliaura-app",
  storageBucket: "eliaura-app.firebasestorage.app",
  messagingSenderId: "1003864503415",
  appId: "1:1003864503415:web:8a961123786e9607480272"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
