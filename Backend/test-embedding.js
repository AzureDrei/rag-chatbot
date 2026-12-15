import embeddingService from "./services/embeddingService.js";

const testEmbedding = async () => {
  try {
    const text =
      "Rafael is a web developer who works with JavaScript and React.";

    const embedding = await embeddingService(text);

    console.log("Embedding generated successfully!");
    console.log("Vector dimensions:", embedding.length);
    console.log("First 10 values:", embedding.slice(0, 10));
  } catch (error) {
    console.error("Embedding test failed:", error);
  }
};

testEmbedding();
