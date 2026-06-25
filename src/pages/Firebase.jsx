// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAGyCG8PQ4PWKu-3bIQyROgODB9gYqXuEY",
  authDomain: "auth-0312.firebaseapp.com",
  projectId: "auth-0312",
  storageBucket: "auth-0312.firebasestorage.app",
  messagingSenderId: "405203650445",
  appId: "1:405203650445:web:275753359151d91fc41fc4",
  measurementId: "G-CKC47YWKVV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;