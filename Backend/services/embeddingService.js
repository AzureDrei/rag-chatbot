import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const embeddingService = async (texts) => {
  const response = await genAI.models.embedContent({
    model: "gemini-embedding-001",
    contents: texts,
  });

  return response.embeddings.map((item) => item.values);
};

export default embeddingService;
