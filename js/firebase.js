import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyApXhBXhg5QJWXVV27McM_H-k2jqGCZVew",
  authDomain: "c-g-confecciones-artesan-9b4de.firebaseapp.com",
  projectId: "c-g-confecciones-artesan-9b4de",
  storageBucket: "c-g-confecciones-artesan-9b4de.firebasestorage.app",
  messagingSenderId: "249333334650",
  appId: "1:249333334650:web:92e362586c7c8526d171c3",
  measurementId: "G-63RDHGGSKB"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
