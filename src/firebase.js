import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD3lwYLDAo3JzQ9a_cl_LTsRGeMGwJwCqs",
  authDomain: "realestateapp-22f13.firebaseapp.com",
  projectId: "realestateapp-22f13",
  storageBucket: "realestateapp-22f13.firebasestorage.app",
  messagingSenderId: "630688579782",
  appId: "1:630688579782:web:8f51dfbec933049ef497c7",
  measurementId: "G-7VMSCFR3QS"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);

// Auth service
export const auth = getAuth(app);

// Firestore service
export const db = getFirestore(app);
