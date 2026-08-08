import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "recede-ai.firebaseapp.com",
  projectId: "recede-ai",
  storageBucket: "recede-ai.firebasestorage.app",
  messagingSenderId: "849250952742",
  appId: "1:849250952742:web:4d5f2434b461cbe25128e7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
