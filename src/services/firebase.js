import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
   apiKey: "AIzaSyDQ2xCwB6RoPFU_FcCCQr03-jmeOSKWcFI",
  authDomain: "greennest-87fcd.firebaseapp.com",
  projectId: "greennest-87fcd",
  storageBucket: "greennest-87fcd.firebasestorage.app",
  messagingSenderId: "332943623826",
  appId: "1:332943623826:web:492aca99f5fc6e7306c84b",
  measurementId: "G-JQ9GJ7VCTC"
};

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
