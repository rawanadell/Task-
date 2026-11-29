import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC38QGkrYMbkTFRiO0qwkS84WLk5gR8U88",
  authDomain: "task-management-53e7a.firebaseapp.com",
  projectId: "task-management-53e7a",
  storageBucket: "task-management-53e7a.firebasestorage.app",
  messagingSenderId: "934400758941",
  appId: "1:934400758941:web:d25ce09995bab4a5e3f074",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
