import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyA8AVu221F5YLTa0klbAW3gtYh-y-fZbhI",
  authDomain: "project-s-17c1b.firebaseapp.com",
  projectId: "project-s-17c1b",
  storageBucket: "project-s-17c1b.firebasestorage.app",
  messagingSenderId: "64810383307",
  appId: "1:64810383307:web:08edbeeba27fb847bbe84e",
  measurementId: "G-NLPHVKEWGC"
};


let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);
export default app;
