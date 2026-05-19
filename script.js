import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAFaA22l9gDhlZ4CGGKx6jHfiNINEu56DY",
  authDomain: "novaauth-93229.firebaseapp.com",
  projectId: "novaauth-93229",
  storageBucket: "novaauth-93229.appspot.com",
  messagingSenderId: "230691134139",
  appId: "1:230691134139:web:a3911e0e204ddd1321e79e"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.addEventListener("DOMContentLoaded", () => {

  // UI ELEMENTS
  const registerBtn = document.getElementById("registerBtn");
  const loginBtn = document.getElementById("loginBtn");

  const showLogin = document.getElementById("showLogin");
  const showRegister = document.getElementById("showRegister");

  const registerBox = document.getElementById("registerBox");
  const loginBox = document.getElementById("loginBox");

  const modeToggle = document.getElementById("modeToggle");

  // DARK MODE
  modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });

  // SWITCH UI (REGISTER <-> LOGIN)
  showLogin.addEventListener("click", () => {
    registerBox.style.display = "none";
    loginBox.style.display = "block";
  });

  showRegister.addEventListener("click", () => {
    loginBox.style.display = "none";
    registerBox.style.display = "block";
  });

  // REGISTER USER
  registerBtn.addEventListener("click", async () => {
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    try {
      await createUserWithEmailAndPassword(auth, email, password);

      alert("Account created successfully!");

      // IMPORTANT FIX: switch to login after signup
      registerBox.style.display = "none";
      loginBox.style.display = "block";

    } catch (error) {
      alert(error.code);
      console.log(error.message);
    }
  });

  // LOGIN USER
  loginBtn.addEventListener("click", async () => {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);

      alert("Login successful!");

      window.location.href = "dashboard.html";

    } catch (error) {
      alert(error.code);
      console.log(error.message);
    }
  });

});

// PROTECT DASHBOARD PAGE
onAuthStateChanged(auth, (user) => {
  if (!user && window.location.pathname.includes("dashboard")) {
    window.location.href = "index.html";
  }
});