import * as lancedb from "@lancedb/lancedb";
import * as arrow from "apache-arrow";

const vectorStore = async (chunks, embeddings) => {
  // 1. Connect to LanceDB
  const db = await lancedb.connect("./data/my_lancedb");

  // 2. Define the table structure
  const schema = new arrow.Schema([
    new arrow.Field("id", new arrow.Utf8()),
    new arrow.Field("text", new arrow.Utf8()),
    new arrow.Field(
      "vector",
      new arrow.FixedSizeList(
        3072,
        new arrow.Field("item", new arrow.Float32(), true),
      ),
    ),
  ]);

  // 3. Combine chunks and embeddings
  const records = chunks.map((chunk, index) => ({
    id: String(index + 1),
    text: chunk,
    vector: embeddings[index],
  }));

  // 4. Create and populate the table
  const table = await db.createTable("documents", records, {
    schema,
    mode: "overwrite",
  });

  return {
    message: "Documents stored successfully!",
    totalRecords: records.length,
  };
};

//5. VectorSearch
const searchDocuments = async (table, questionEmbedding) => {
  const results = await table
    .vectorSearch(questionEmbedding)
    .limit(3)
    .toArray();

  return results;
};

export default vectorStore;
