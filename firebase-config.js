import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCtg6vAxDwnPsGmDClkI6Go9l-x_nr_qig",
  authDomain: "times-gadna.firebaseapp.com",
  projectId: "times-gadna",
  storageBucket: "times-gadna.firebasestorage.app",
  messagingSenderId: "590565351191",
  appId: "1:590565351191:web:4522e985a06c5b9d02a152",
  measurementId: "G-TBMN0PHWKB"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
