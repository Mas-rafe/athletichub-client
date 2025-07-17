// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB8TByYgmSsfqcxgGSiDpz38-9LE38tfx0",
  authDomain: "athletichub-9f583.firebaseapp.com",
  projectId: "athletichub-9f583",
  storageBucket: "athletichub-9f583.firebasestorage.app",
  messagingSenderId: "835826531168",
  appId: "1:835826531168:web:b2685dab802b16bf3ebc05"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)