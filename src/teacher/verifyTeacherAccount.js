import { account } from "../lib/appwrite.js";

// ================= MODAL ELEMENTS =================
const verifyModal = document.getElementById("verify-modal");
const scanReferenceModal = document.getElementById("scanReference-modal");

const openScanQRCodeBtn = document.getElementById("open-scanQRCode-modal");
const closeVerifyModalBtn = document.getElementById("close-verify-modal");
const closeScanReferenceBtn = document.getElementById("close-scanReference-modal");
const verifyButton = document.getElementById("button-verify");

// ================= CHECK USER VERIFICATION =================
async function isUserVerified() {
  try {
    const user = await account.get();
    return user.emailVerification; // true if verified, false otherwise
  } catch (error) {
    console.error("Error fetching user data:", error);
    return false;
  }
}

// ================= OPEN SCAN / VERIFY LOGIC =================
openScanQRCodeBtn.addEventListener("click", async () => {
  const verified = await isUserVerified();
  if (!verified) {
    // User not verified → show verification modal
    verifyModal.classList.remove("hidden");
  } else {
    // User verified → show scan/reference modal
    scanReferenceModal.classList.remove("hidden");
  }
});

// ================= CLOSE MODALS =================
closeVerifyModalBtn.addEventListener("click", () => {
  verifyModal.classList.add("hidden");
});

closeScanReferenceBtn.addEventListener("click", () => {
  scanReferenceModal.classList.add("hidden");
});

// ================= HANDLE VERIFICATION EMAIL =================
verifyButton.addEventListener("click", async () => {
  verifyButton.disabled = true; // disable to prevent spam
  verifyButton.textContent = "Sending...";

  try {
    const user = await account.get();
    await account.updateVerification(user.$id, "secret"); // send verification email
    alert("Verification email sent. Please check your inbox.");
    verifyModal.classList.add("hidden");
  } catch (error) {
    console.error("Error sending verification email:", error);
    alert("Could not send email. Try again after a few minutes.");
  } finally {
    verifyButton.disabled = false;
    verifyButton.textContent = "Send Verification Email";
  }
});
