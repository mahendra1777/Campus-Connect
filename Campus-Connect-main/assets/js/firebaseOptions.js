// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyChnd1ARFajbkPKvGLdCBijQWjhf6bqpAU",
  authDomain: "campus-connect-161f2.firebaseapp.com",
  projectId: "campus-connect-161f2",
  storageBucket: "campus-connect-161f2.firebasestorage.app",
  messagingSenderId: "158995038888",
  appId: "1:158995038888:web:b6a2feb1b5a89a6c40789d",
  measurementId: "G-HC5P8NL1XZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };



