import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAIG4f1o3J0786xOKZU6ytOzsocbCsXb-g",
  authDomain: "myfirstproject-dc19d.firebaseapp.com",
  projectId: "myfirstproject-dc19d",
  storageBucket: "myfirstproject-dc19d.firebasestorage.app",
  messagingSenderId: "28730944038",
  appId: "1:28730944038:web:a66ee9f0bcdf2174fa54e7",
  measurementId: "G-HT8WTT2EQQ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const firestore = getFirestore(app);

export default app;
