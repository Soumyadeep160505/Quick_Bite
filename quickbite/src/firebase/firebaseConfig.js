// src/firebase/firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyClo8Eq5aPW5JdtwCOlt22UZdGwMJVikrY",
  authDomain: "quickbite-4defe.firebaseapp.com",
  projectId: "quickbite-4defe",
  storageBucket: "quickbite-4defe.firebasestorage.app",
  messagingSenderId: "1075470354739",
  appId: "1:1075470354739:web:bd5bc2666b8827277c5646",
  measurementId: "G-Q6BXR97JGP"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
