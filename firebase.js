import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAUFfFEWPYALHJ1-4lCfLXqsmNMxuanphM",
  authDomain: "loadsheddingapp-41108.firebaseapp.com",
  databaseURL: "https://loadsheddingapp-41108-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "loadsheddingapp-41108",
  storageBucket: "loadsheddingapp-41108.firebasestorage.app",
  messagingSenderId: "867140186038",
  appId: "1:867140186038:web:30b1355ddfc4993b671b17"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);

console.log("firebase.js loaded correctly");
