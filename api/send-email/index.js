import { sendApprovalNotification } from "../controllers/sendApproveRejectController.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res
      .status(405)
      .json({ success: false, message: "Method not allowed" });
  }

  try {
    const { paperId, paperTitle, status, userEmail } = req.body;

    await sendApprovalNotification({
      paperId,
      paperTitle,
      status,
      userEmail,
    });

    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Send email error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to send notification",
      error: error.message,
    });
  }
}
