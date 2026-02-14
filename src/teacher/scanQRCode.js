import { Html5Qrcode } from "html5-qrcode";

const scanModal = document.getElementById("scanReference-modal");
const closeBtn = document.getElementById("close-scanReference-modal");
const startScanBtn = document.getElementById("start-qr-scan");
const qrReaderDiv = document.getElementById("qr-reader");
const submitBtn = document.getElementById("submit-reference-code");
const referenceInput = document.getElementById("reference-code");

let html5QrCode = null;

startScanBtn.addEventListener("click", async () => {
  qrReaderDiv.classList.remove("hidden");

  if (!html5QrCode) {
    html5QrCode = new Html5Qrcode("qr-reader");
  }

  try {
    await html5QrCode.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: 250 },
      (decodedText) => {
        console.log("QR Code:", decodedText);
        referenceInput.value = decodedText;
        stopScan();
      }
    );
  } catch (err) {
    console.error("Unable to start QR scan:", err);
  }
});

async function stopScan() {
  if (html5QrCode) {
    try {
      await html5QrCode.stop();
      await html5QrCode.clear();
      qrReaderDiv.classList.add("hidden");
    } catch (err) {
      console.log("Stop failed:", err);
    }
  }
}

closeBtn.addEventListener("click", () => {
  stopScan();
  scanModal.classList.add("hidden");
});

submitBtn.addEventListener("click", () => {
  const code = referenceInput.value.trim();
  if (code) {
    console.log("Reference code submitted:", code);
    scanModal.classList.add("hidden");
    stopScan();
  }
});
