import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import embeddingService from "./embeddingService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const chunkText = (text, chunkSize = 500, overlap = 50) => {
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);

  const chunks = [];
  let currentChunk = "";

  for (const paragraph of paragraphs) {
    const candidate = currentChunk
      ? `${currentChunk}\n\n${paragraph}`
      : paragraph;

    if (candidate.length <= chunkSize) {
      currentChunk = candidate;
      continue;
    }

    if (currentChunk) {
      chunks.push(currentChunk);
      currentChunk = "";
    }

    if (paragraph.length <= chunkSize) {
      currentChunk = paragraph;
      continue;
    }

    const words = paragraph.split(/\s+/);

    for (const word of words) {
      const candidateWord = currentChunk ? `${currentChunk} ${word}` : word;

      if (candidateWord.length <= chunkSize) {
        currentChunk = candidateWord;
      } else {
        if (currentChunk) {
          chunks.push(currentChunk);
        }

        currentChunk = word;
      }
    }
  }

  if (currentChunk) {
    chunks.push(currentChunk);
  }

  return chunks;
};

const ragService = async (question) => {
  const documentPath = path.join(__dirname, "../dummy-document.txt");

  const document = await fs.readFile(documentPath, "utf-8");

  console.log("Document content:", document);

  const chunks = chunkText(document);

  chunks.forEach((chunk, index) => {
    console.log(`Chunk ${index + 1}:`, chunk.length, "characters");
    console.log(chunk);
  });

  const embeddings = await embeddingService(chunks);

  console.log("Generated embeddings:", embeddings.length);
  console.log("Vector dimensions:", embeddings[0].length);

  return {
    message: "Document embeddings generated successfully!",
    totalChunks: chunks.length,
    totalEmbeddings: embeddings.length,
    vectorDimensions: embeddings[0].length,
  };
};
export default ragService;
