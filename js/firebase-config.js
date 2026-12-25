import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBR1UDlpzwtBBeL6OmQgSHSV5o0Js6SI9c",
  authDomain: "printingservice-7908f.firebaseapp.com",
  projectId: "printingservice-7908f",
  storageBucket: "printingservice-7908f.firebasestorage.app",
  messagingSenderId: "471602931612",
  appId: "1:471602931612:web:47814222585e290d1eca59",
  measurementId: "G-DK4YD2MB98"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);