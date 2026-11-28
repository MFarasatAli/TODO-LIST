import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCkohv5p50lcPDtevKznmiOfbTrz9fs6v4",
    authDomain: "todolist-f6a9a.firebaseapp.com",
    projectId: "todolist-f6a9a",
    storageBucket: "todolist-f6a9a.firebasestorage.app",
    messagingSenderId: "730643848826",
    appId: "1:730643848826:web:924fe70c2694dc1d52e5c3",
    measurementId: "G-3XNMGE56V9"
  };
 // Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {
  db,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc
};