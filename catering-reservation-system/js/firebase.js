// js/firebase.js

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCaeIZhewb_QQBk-v6kbdwmeWzVtvXllI8",
  authDomain: "catering-reservation-sys-aba40.firebaseapp.com",
  projectId: "catering-reservation-sys-aba40",
  storageBucket: "catering-reservation-sys-aba40.firebasestorage.app",
  messagingSenderId: "639326015570",
  appId: "1:639326015570:web:4446548bd6e132b61acf8b"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
