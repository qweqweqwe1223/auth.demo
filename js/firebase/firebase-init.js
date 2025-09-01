import { initializeApp } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCg9S2_3YmVCGJk5Zn5I7NUBcvPIQk6rN8",
    authDomain: "project-f281d.firebaseapp.com",
    projectId: "project-f281d",
    storageBucket: "project-f281d.firebasestorage.app",
    messagingSenderId: "876470063564",
    appId: "1:876470063564:web:cb58ca4ed5522191da8d69",
    measurementId: "G-0FXMESKX8W"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app)

  export {app, auth}