import { account } from "../lib/appwrite.js";
import {
  checkUserVerification,
  sendVerificationEmail,
} from "../lib/verification.js";
import { uploadResearchPaper } from "../lib/uploadResearch.js";

document.addEventListener("DOMContentLoaded", () => {
  // ================= ELEMENTS =================
  const openPublishModalBtn = document.getElementById("open-publish-modal");

  const publishModal = document.getElementById("publish-modal");
  const closePublishModal = document.getElementById("close-publish-modal");

  const verifyModal = document.getElementById("verify-modal");
  const closeVerifyModal = document.getElementById("close-verify-modal");
  const buttonSentVerify = document.getElementById("button-verify");

  const publishForm = document.getElementById("publish-form");
  const addResearcherBtn = document.getElementById("add-researcher");
  const researchersContainer = document.getElementById("researchers-container");

  const featureModal = document.getElementById("feature-modal");
  const closeFeatureModal = document.getElementById("close-feature-modal");
  const btnVersioning = document.getElementById("btn-versioning");
  const btnPublication = document.getElementById("btn-publication");

  const researchRepoModal = document.getElementById("researchRepo-modal");
  const closeResearchRepoModal = document.getElementById(
    "close-researchRepo-modal"
  );

  const researchRepoForm = document.getElementById("researchRepo-form");

  // ================= INITIAL STATE =================
  publishModal.classList.add("hidden");
  verifyModal.classList.add("hidden");
  featureModal.classList.add("hidden");
  researchRepoModal.classList.add("hidden");

  // ================= OPEN MODAL =================
  openPublishModalBtn.addEventListener("click", async () => {
    try {
      const isVerified = await checkUserVerification();

      if (!isVerified) {
        verifyModal.classList.remove("hidden");
        return;
      }

      featureModal.classList.remove("hidden");
    } catch (err) {
      console.error(err);
      alert("You must be logged in.");
    }
  });

  // ================= CLOSE MODALS =================
  closePublishModal.addEventListener("click", () =>
    publishModal.classList.add("hidden")
  );

  closeVerifyModal.addEventListener("click", () =>
    verifyModal.classList.add("hidden")
  );

  closeFeatureModal.addEventListener("click", () =>
    featureModal.classList.add("hidden")
  );

  closeResearchRepoModal.addEventListener("click", () =>
    researchRepoModal.classList.add("hidden")
  );

  // ================= FEATURE SELECTION =================
  btnVersioning.addEventListener("click", () => {
    featureModal.classList.add("hidden");
    researchRepoModal.classList.remove("hidden");
  });

  btnPublication.addEventListener("click", () => {
    featureModal.classList.add("hidden");
    publishModal.classList.remove("hidden");
  });

  // ================= SEND VERIFICATION =================
  buttonSentVerify.addEventListener("click", async () => {
    await sendVerificationEmail(buttonSentVerify);
  });

  // ================= ADD RESEARCHER =================
  addResearcherBtn.addEventListener("click", () => {
    const wrapper = document.createElement("div");
    wrapper.className = "flex items-center gap-2 mt-2";

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Researcher Name";
    input.required = true;
    input.className =
      "flex-1 w-full rounded-xl border px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none";

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "✕";
    removeBtn.className =
      "text-red-500 hover:text-red-700 font-bold text-sm p-1";
    removeBtn.addEventListener("click", () => wrapper.remove());

    wrapper.appendChild(input);
    wrapper.appendChild(removeBtn);
    researchersContainer.appendChild(wrapper);
  });

  // ================= SUBMIT PUBLISH FORM =================
  let isPublishing = false;

  publishForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isPublishing) return;
    isPublishing = true;

    try {
      const title = document.getElementById("research-title").value.trim();
      const description = document
        .getElementById("research-description")
        .value.trim();
      const adviser = document.getElementById("research-adviser").value.trim();
      const date = document.getElementById("research-date").value;
      const category = document
        .getElementById("research-category")
        .value.trim();
      const fileInput = document.getElementById("research-file");

      if (!title || !description || !adviser || !date || !category) {
        alert("Please fill all fields.");
        return;
      }

      if (!fileInput.files.length) {
        alert("Please upload a PDF file.");
        return;
      }

      const file = fileInput.files[0];
      if (file.type !== "application/pdf") {
        alert("Only PDF files are allowed.");
        return;
      }

      const user = await account.get();
      const ownerId = user.$id;
      const email = user.email;

      const researchers = Array.from(
        researchersContainer.querySelectorAll("input")
      )
        .map((i) => i.value.trim())
        .filter(Boolean)
        .join("|");

      await uploadResearchPaper({
        title,
        description,
        adviser,
        date,
        category,
        researchers,
        file,
        ownerId,
        email,
      });

      alert("Research paper published successfully!");

      publishForm.reset();
      researchersContainer.innerHTML = `
        <input
          type="text"
          placeholder="Researcher Name"
          class="w-full rounded-xl border px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          required
        />
      `;

      publishModal.classList.add("hidden");
    } catch (err) {
      console.error("Publish error:", err);
      alert(err.message || "Failed to publish");
    } finally {
      isPublishing = false;
    }
  });

  // ================= SUBMIT RESEARCH REPO FORM =================
  let isRepoPublishing = false;

  researchRepoForm.addEventListener("submit", async (e) => {
    e.preventDefault();
 
  });
});
