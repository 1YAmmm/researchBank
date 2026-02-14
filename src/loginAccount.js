import { account } from "./lib/appwrite.js";
import { ID } from "appwrite";

/* ================= LOGIN ================= */
const loginForm = document.getElementById("login-panel");
const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = loginEmail.value.trim();
  const password = loginPassword.value;

  try {
    // 1. Create session
    await account.createEmailPasswordSession(email, password);

    // 2. Get user info
    let user;
    try {
      user = await account.get();
    } catch {
      // Session exists but user fetch failed
      alert("Unable to fetch user info. Redirecting...");
      window.location.href = "/index.html";
      return;
    }

    const labels = user.labels || [];

    // 3. Redirect based on labels
    if (labels.includes("admin")) {
      window.location.href = "/admin.html";
    } else if (labels.includes("teacher")) {
      window.location.href = "/teacher.html";
    } else if (labels.includes("student")) {
      window.location.href = "/main.html";
    } else {
      // Default fallback
      alert("No valid role found. Redirecting to main page.");
      window.location.href = "/main.html";
    }

  } catch (error) {
    console.error(error);
    alert(error.message || "Login failed");
  }
});
