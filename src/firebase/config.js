import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyA38kewcVeaWIUsL9ZVLWIkwmB4sQ36Z3I",
    authDomain: "sqa-assignment.firebaseapp.com",
    projectId: "sqa-assignment",
    storageBucket: "sqa-assignment.firebasestorage.app",
    messagingSenderId: "758570267479",
    appId: "1:758570267479:web:83c823cdf03468584d0412",
    measurementId: "G-WFBFZX0YTC"
  };

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);