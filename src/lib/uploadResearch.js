import { databases, storage } from "./appwrite.js";
import { ID } from "appwrite";

export async function uploadResearchPaper({
  title,
  description,
  adviser,
  date,
  category,
  researchers,
  file,
  ownerId,
  email,
}) {
  // Upload PDF file
  const fileId = ID.unique();

  const uploadedFile = await storage.createFile(
    "6952637b00002e00f85d", // Storage Bucket ID
    fileId,
    file
  );

  // Create document in database
  const doc = await databases.createDocument(
    "69525e230018d989fc0b", // Database ID
    "pendingdocs", // Collection ID
    ID.unique(),
    {
      title,
      description,
      adviser,
      date,
      category,
      researchers,
      pdfFileId: uploadedFile.$id,
      ownerId,
      email,
    }
  );

  return doc;
}
