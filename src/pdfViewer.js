const pdfModal = document.getElementById("pdf-modal");
const pdfFrame = document.getElementById("pdf-frame");
const pdfTitle = document.getElementById("pdf-title");
const closePdfModal = document.getElementById("close-pdf-modal");
const downloadBtn = document.getElementById("open-pdf-newtab");

// Open modal when clicking Read Paper
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("open-pdf-btn")) {
    const pdfUrl = e.target.dataset.pdf;
    const title = e.target.dataset.title;

    pdfTitle.textContent = title;

    // Show PDF using Google Docs Viewer (for Android support)
    pdfFrame.src =
      "https://docs.google.com/gview?embedded=true&url=" +
      encodeURIComponent(pdfUrl);

    // Download Button Setup (direct pdf download)
    downloadBtn.href = pdfUrl;
    downloadBtn.setAttribute("download", title + ".pdf");
    downloadBtn.textContent = "Download";

    pdfModal.classList.remove("hidden");
    pdfModal.classList.add("flex");
  }
});

// Close modal
closePdfModal.addEventListener("click", () => {
  pdfModal.classList.add("hidden");
  pdfModal.classList.remove("flex");
  pdfFrame.src = "";
});

// Close modal if click outside panel
pdfModal.addEventListener("click", (e) => {
  if (e.target === pdfModal) {
    pdfModal.classList.add("hidden");
    pdfModal.classList.remove("flex");
    pdfFrame.src = "";
  }
});
