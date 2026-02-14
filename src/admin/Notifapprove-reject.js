// src/admin/Notifapprove-reject.js

/**
 * Send approve/reject notification via backend API
 * @param {Object} params
 * @param {string} params.paperId
 * @param {string} params.paperTitle
 * @param {string} params.status
 * @param {string} params.userEmail
 */
export async function sendNotifDecision({
  paperId,
  paperTitle,
  status,
  userEmail,
}) {
  if (!paperId || !paperTitle || !status || !userEmail) {
    throw new Error("Missing required fields for notification");
  }

  try {
    const res = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        paperId,
        paperTitle,
        status,
        userEmail,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("API Error:", data);
      throw new Error(data?.error || "Failed to send notification");
    }

    return data;
  } catch (err) {
    console.error("Notification fetch error:", err);
    throw new Error("Failed to send notification");
  }
}
