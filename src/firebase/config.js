// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";  // <-- add this

const firebaseConfig = {
  apiKey: "AIzaSyB3LUxT_D0CVMseg8w-tzUJgJvAd2b50ss",
  authDomain: "blood-bank-app-98821.firebaseapp.com",
  projectId: "blood-bank-app-98821",
  storageBucket: "blood-bank-app-98821.firebasestorage.app",
  messagingSenderId: "701640876682",
  appId: "1:701640876682:web:28b0e7561c0c41d8410373",
  measurementId: "G-5BX49WBZ1D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);  // <-- add this

export { app, analytics, auth }; // <-- export auth
