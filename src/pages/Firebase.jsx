// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCyNF7HxbJNmL08Ss0-3WF3YdUqp3hESVI",
  authDomain: "auth-26122006-16a04.firebaseapp.com",
  projectId: "auth-26122006-16a04",
  storageBucket: "auth-26122006-16a04.firebasestorage.app",
  messagingSenderId: "785122107443",
  appId: "1:785122107443:web:2131aba9388b5990ed8346",
  measurementId: "G-6HBFFFX6LJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;