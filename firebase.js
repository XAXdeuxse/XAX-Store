const firebaseConfig = {
  apiKey: "AIzaSyB0dn2gt_WaOemXqkhHXC7lKl3zk809eqI",
  authDomain: "xax-store-6de44.firebaseapp.com",
  projectId: "xax-store-6de44",
  storageBucket: "xax-store-6de44.firebasestorage.app",
  messagingSenderId: "40386872794",
  appId: "1:40386872794:web:2a862a42b0591a6eab6ce3",
  measurementId: "G-1WPL7JSEPT"
};
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";

const app = initializeApp(firebaseConfig);
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

// Firebase Console'dan aldığın mevcut ayarları buraya koy
const firebaseConfig = {
  // Mevcut firebaseConfig bilgilerini koru
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
