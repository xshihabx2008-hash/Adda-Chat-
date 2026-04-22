import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔥 তোমার Firebase project এর config এখানে বসাও
const firebaseConfig = {
  apiKey: "AIzaSyCWKLqnZzeaIrw6J6JZUTGDm9cKTM6g7Ds",
  authDomain: "adda-chat-41043.firebaseapp.com",
  projectId: "adda-chat-41043",
  storageBucket: "adda-chat-41043.firebasestorage.app",
  messagingSenderId: "317041468751",
  appId: "1:317041468751:web:853cf8b37ee2845a82113a",
  measurementId: "G-NCYD8ES1KJ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);