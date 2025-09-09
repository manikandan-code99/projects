// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAGbuIRqnAUkQB81tz6iePtJtcL5vb8gwc",
  authDomain: "clone-app-15ec6.firebaseapp.com",
  projectId: "clone-app-15ec6",
  storageBucket: "clone-app-15ec6.firebasestorage.app",
  messagingSenderId: "769548964001",
  appId: "1:769548964001:web:740cc51d4ad8dccc4be0e0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth =getAuth(app);
// const db =getFirestore();
export{app , auth };