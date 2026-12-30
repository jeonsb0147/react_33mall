// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCMeZbjdaFWYxO308hGQUd7mVRhH32R6r4",
  authDomain: "nextbase-board-42871.firebaseapp.com",
  projectId: "nextbase-board-42871",
  storageBucket: "nextbase-board-42871.firebasestorage.app",
  messagingSenderId: "1073707570825",
  appId: "1:1073707570825:web:482e1887196e261eb2d858",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
