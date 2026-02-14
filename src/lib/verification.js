import { account } from "./appwrite.js";

export async function checkUserVerification() {
  const user = await account.get();
  return user.emailVerification;
}

export async function sendVerificationEmail(button) {
  try {
    button.disabled = true;

    await account.createVerification(
      "https://researchbank-eta.vercel.app/verified-account.html"
    );

    button.textContent = "Verification Sent!";
    button.classList.add("bg-green-500", "text-white");
  } catch (err) {
    console.error("Verification error:", err);
    alert(err.message || "Verification failed");
    button.disabled = false;
  }
}
