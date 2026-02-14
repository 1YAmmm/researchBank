import { registerUser } from "../controllers/authController.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res
      .status(405)
      .json({ message: `Method ${req.method} Not Allowed` });
  }

  try {
    await registerUser(req, res);
  } catch (error) {
    console.error("Register API error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}
