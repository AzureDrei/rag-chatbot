import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const chunkText = (text) => {
  const chunks = text
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim())
    .filter((chunk) => chunk.length > 0);

  return chunks;
};

const ragService = async (question) => {
  const documentPath = path.join(__dirname, "../dummy-document.txt");

  const document = await fs.readFile(documentPath, "utf-8");

  console.log("Document content:", document);

  return document;
};

export default ragService;
