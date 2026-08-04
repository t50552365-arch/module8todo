import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: process.env.REACT_APP_ApiKey,
  authDomain: process.env.REACT_APP_AuthDomain,
  projectId: process.env.REACT_APP_ProjectId,
  storageBucket: process.env.REACT_APP_Storage,
  messagingSenderId: process.env.REACT_APP_MessagingSenderId,
  appId: process.env.AppId,
  measurementId: process.env.REACT_APP_MeasurementId,
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export default db;
