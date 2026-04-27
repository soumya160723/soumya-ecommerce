import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBxMybwtWbTl5fbv7UBaUi1-6l5OQlebE8",
  authDomain: "soumya-store.firebaseapp.com",
  projectId: "soumya-store",
  storageBucket: "soumya-store.firebasestorage.app",
  messagingSenderId: "165138354935",
  appId: "1:165138354935:web:265d9bd9177d1c1ae039f2"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);