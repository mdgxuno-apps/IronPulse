import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBmeheRttHGndM__i_kT81OpFKD3jnl2qo",
  authDomain: "coachingapp-cef6c.firebaseapp.com",
  projectId: "coachingapp-cef6c",
  storageBucket: "coachingapp-cef6c.firebasestorage.app",
  messagingSenderId: "909165666550",
  appId: "1:909165666550:web:759007bce29fe920f44cd7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);