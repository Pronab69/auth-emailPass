// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAujK6txlIIR0T9S6xEpmFsfVd8c2hLJcI",
  authDomain: "scnd-firebase.firebaseapp.com",
  projectId: "scnd-firebase",
  storageBucket: "scnd-firebase.firebasestorage.app",
  messagingSenderId: "339129939247",
  appId: "1:339129939247:web:fd81d1d844921b95269dda"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)