// teacherPanelSwitch.js

// ================= DOM SELECTORS =================
const publishedLink = document.getElementById("published-link");
const submissionsLink = document.getElementById("submissions-link");
const accountLink = document.getElementById("account-link");

const publishedPanel = document.getElementById("published-panel");
const submissionsPanel = document.getElementById("submissions-panel");
const accountPanel = document.getElementById("account-panel");

// Verify Modal elements
const verifyModal = document.getElementById("verify-modal");
const closeVerifyModalBtn = document.getElementById("close-verify-modal");

// Mobile sidebar toggle
const toggleSidebarBtn = document.getElementById("toggle-sidebar");
const sidebar = document.getElementById("sidebar");

// ================= PANEL SWITCH FUNCTION =================
function showPanel(panel) {
  // Hide all panels
  publishedPanel.classList.add("hidden");
  submissionsPanel.classList.add("hidden");
  accountPanel.classList.add("hidden");

  // Show selected panel
  panel.classList.remove("hidden");
}

// ================= EVENT LISTENERS =================
// Sidebar link clicks
publishedLink.addEventListener("click", (e) => {
  e.preventDefault();
  showPanel(publishedPanel);
});

submissionsLink.addEventListener("click", (e) => {
  e.preventDefault();
  showPanel(submissionsPanel);
});

accountLink.addEventListener("click", (e) => {
  e.preventDefault();
  showPanel(accountPanel);
});

// ================= MODAL CLOSE =================
// Close Verify Modal
closeVerifyModalBtn.addEventListener("click", () => {
  verifyModal.classList.add("hidden");
});

// ================= MOBILE SIDEBAR TOGGLE =================
toggleSidebarBtn.addEventListener("click", () => {
  sidebar.classList.toggle("-translate-x-full");
});
