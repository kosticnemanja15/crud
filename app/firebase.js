// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDQIkOPeviszQ7__RlUh5iaQs6MoOyR1mE",
  authDomain: "fir-nextvezba.firebaseapp.com",
  projectId: "fir-nextvezba",
  storageBucket: "fir-nextvezba.firebasestorage.app",
  messagingSenderId: "601286675764",
  appId: "1:601286675764:web:04c960beff2132ee5d2961",
  measurementId: "G-M1E1NBQ8LR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;