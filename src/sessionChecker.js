import { account } from "./lib/appwrite.js";
import { ID } from "appwrite";

/* ================= CHECK ACTIVE SESSION ================= */
document.addEventListener("DOMContentLoaded", async () => {
  try {
    // Check if session exists
    const user = await account.get();
    const labels = user.labels || [];

    // Redirect based on role
    if (labels.includes("admin")) {
      window.location.href = "/admin.html";
    } else {
      window.location.href = "/main.html";
    }
  } catch (error) {
    // No active session → stay on login/register page
    console.log("No active session");
  }
});
