import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "lmslogin-356ad.firebaseapp.com",
  projectId: "lmslogin-356ad",
  storageBucket: "lmslogin-356ad.firebasestorage.app",
  messagingSenderId: "863506665089",
  appId: "1:863506665089:web:2d4daf7a3d0f8a37ad0780"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
