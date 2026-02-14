import { ID } from "node-appwrite";
import { account, users } from "../utils/appwrite.js";

export const registerUser = async (req, res) => {
  const { fullname, email, password, label } = req.body;

  if (!fullname || !email || !password || !label) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (label !== "student" && label !== "teacher") {
    return res.status(400).json({ message: "Invalid label selected" });
  }

  try {
    // Create account
    const response = await account.create(
      ID.unique(),
      email,
      password,
      fullname
    );

    // Assign label (student/teacher)
    await users.updateLabels(response.$id, [label]);

    return res.status(201).json({
      message: "User created successfully",
      user: {
        id: response.$id,
        email: response.email,
        name: response.name,
        label: label,
      },
    });
  } catch (error) {
    console.error("Appwrite error:", error);

    return res.status(error.code || 500).json({
      message: error.message || "Registration failed",
    });
  }
};
