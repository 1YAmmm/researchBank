// src/controllers/sendApproveRejectController.js
import { messaging } from "../utils/appwrite.js";

/**
 * Generates a safe message ID for Appwrite
 * Rules:
 * - max 36 chars
 * - only a-z, A-Z, 0-9, ., -, _
 * - cannot start with a special char
 */
function generateMessageId() {
  // "msg-" prefix + 10 random chars
  return "msg-" + Math.random().toString(36).substr(2, 10);
}

/**
 * Send approval or rejection email
 */
export const sendApprovalNotification = async ({
  paperId,
  paperTitle,
  status,
  userEmail,
}) => {
  if (!paperId || !paperTitle || !status || !userEmail) {
    throw new Error("Missing required fields");
  }

  const subject = `Paper ${status.toUpperCase()}: ${paperTitle}`;
  const body = `
Hello,

Your paper titled "${paperTitle}" (ID: ${paperId}) has been ${status}.

Thank you,
Research Bank Team
`;

  // generate safe messageId
  const messageId = generateMessageId();

  const message = await messaging.createEmail(
    messageId, // ✅ safe message ID
    subject,
    body,
    [], // topics
    [userEmail], // targets (EMAIL)
    [], // cc
    [], // bcc
    false // html = false
  );

  return message;
};
