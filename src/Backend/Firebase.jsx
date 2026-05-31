// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

//! important all the service that u want
import {getAuth} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import firebase from "firebase/compat/app";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBX7H-TyhXVS0-hkiXKVO_UfpGZSWQuVhk",
  authDomain: "majorproject104.firebaseapp.com",
  projectId: "majorproject104",
  storageBucket: "majorproject104.firebasestorage.app",
  messagingSenderId: "569032985492",
  appId: "1:569032985492:web:e0d1ce35026a14a65edd81",
  measurementId: "G-DH2Q2XKBFM"
};

//! Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export let __AUTH = getAuth(firebaseApp)
export let __DB = getFirestore(firebaseApp)
