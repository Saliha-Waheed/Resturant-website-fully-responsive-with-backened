import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Aapki Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyDGtK1ZAGYTBiSgad3N1Uz9iy9KdPUz9LQ",
    authDomain: "foodie-restaurant-68e00.firebaseapp.com",
    projectId: "foodie-restaurant-68e00",
    storageBucket: "foodie-restaurant-68e00.firebasestorage.app",
    messagingSenderId: "653234076175",
    appId: "1:653234076175:web:92cc31fcda03ceaed9817a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Yahan hum sab kuch sahi tarah export kar rahe hain taake orderr.html ko mil sakein
export { auth, onAuthStateChanged, db, collection, addDoc, serverTimestamp };