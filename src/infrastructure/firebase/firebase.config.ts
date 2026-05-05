import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA6R3qV4lmPzJc9zvhMrHLPdF-22SRl5eU",
  authDomain: "pwa-base-datos.firebaseapp.com",
  projectId: "pwa-base-datos",
  storageBucket: "pwa-base-datos.firebasestorage.app",
  messagingSenderId: "973030117576",
  appId: "1:973030117576:web:8a0c03b9169b82b64d55fd",
  measurementId: "G-51FFEJ4SZL"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);




