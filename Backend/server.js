import express from "express";
import dotenv from "dotenv";
import chatRoutes from "./routes/ChatRoutes.js";

dotenv.config();
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/chat", chatRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "RAG chatbot backend is running!",
  });
});

app.listen(PORT, () => {
  console.log(`listening at port: ${PORT}`);
});
