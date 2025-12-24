import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDL8_pgO64cPJMzwMmGot8bC1GWSmKLy_c",
  authDomain: "phone-verification-app-89ef1.firebaseapp.com",
  projectId: "phone-verification-app-89ef1",
  storageBucket: "phone-verification-app-89ef1.firebasestorage.app",
  messagingSenderId: "736421852450",
  appId: "1:736421852450:web:99103f7bd5b10a056aa17b",
  measurementId: "G-Y3H0K018F8",
};

const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
