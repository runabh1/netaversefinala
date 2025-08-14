// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC4t7NtG6GFRHQKhCfQZJM3qps09saqg3o",
  authDomain: "bhasadocs-app.firebaseapp.com",
  projectId: "bhasadocs-app",
  storageBucket: "bhasadocs-app.firebasestorage.app",
  messagingSenderId: "17989437524",
  appId: "1:17989437524:web:05524d58590a08f61e05c1",
  measurementId: "G-9CNEG57V96"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
let analytics;
// Check if we are in a browser environment before initializing analytics
if (typeof window !== 'undefined') {
    isSupported().then((supported) => {
        if (supported) {
            analytics = getAnalytics(app);
        }
    });
}

export const auth = getAuth(app);
