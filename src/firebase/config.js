import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// const firebaseConfig = {
//   apiKey: "AIzaSyCLGP807aT5N0WRW7NbDpTsFv1UoVNv7JU",
//   authDomain: "chai-c3ea3.firebaseapp.com",
//   projectId: "chai-c3ea3",
//   storageBucket: "chai-c3ea3.appspot.com",
//   messagingSenderId: "983543395470",
//   appId: "1:983543395470:web:9ba4badc5db01500d485df",
//   measurementId: "G-82DE71T11Y",
// };

const firebaseConfig = {
  apiKey: "AIzaSyAawFduDVCOo-jazsU-OfcfceXsBQsKG4M",
  authDomain: "chai-lyf.firebaseapp.com",
  projectId: "chai-lyf",
  storageBucket: "chai-lyf.firebasestorage.app",
  messagingSenderId: "447699131989",
  appId: "1:447699131989:web:8c3026d38ed09b568f7edc",
  measurementId: "G-WFLLC8W8MG",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
