import express from "express";
import dotenv from "dotenv";
import chatRoutes from "./routes/ChatRoutes.jsx";

dotenv.config();

const port = connect.env.PORT || 3000;

const app = express();
app.use(express.json());

app.use("/api/chat", chatRoutes);

app.listen(port, () => {
  console.log(`listening at port: ${port}`);
});
