
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDWaeFllk-3UX_orIye22IIMkCSAfcCyKs",
  authDomain: "final-project-200ed.firebaseapp.com",
  projectId: "final-project-200ed",
  storageBucket: "final-project-200ed.firebasestorage.app",
  messagingSenderId: "49804178600",
  appId: "1:49804178600:web:0878b33a2baeb2a4be3e9d",
  measurementId: "G-V9XY8FNPPG"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;