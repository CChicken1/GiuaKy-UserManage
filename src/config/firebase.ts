import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDdsgDUPwS5KrAqNTYM_F1mhsecepqeT1c",
  authDomain: "app-project-1c938.firebaseapp.com",
  databaseURL: "https://app-project-1c938-default-rtdb.firebaseio.com",
  projectId: "app-project-1c938",
  storageBucket: "app-project-1c938.firebasestorage.app",
  messagingSenderId: "476695952221",
  appId: "1:476695952221:web:a8a38c2648c77cfff186b4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);