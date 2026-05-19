import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAFaA22l9gDhlZ4CGGKx6jHfiNINEu56DY",
  authDomain: "novaauth-93229.firebaseapp.com",
  projectId: "novaauth-93229",
  storageBucket: "novaauth-93229.firebasestorage.app",
  messagingSenderId: "230691134139",
  appId: "1:230691134139:web:a3911e0e204ddd1321e79e"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// REGISTER
document.getElementById("registerBtn").addEventListener("click", async () => {
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Registration Successful!");
  } catch (error) {
    alert(error.message);
  }
});

// LOGIN
document.getElementById("loginBtn").addEventListener("click", async () => {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "dashboard.html";
  } catch (error) {
    alert(error.message);
  }
});