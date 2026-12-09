import ragService from "../services/ragService.js";

const chatController = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please provide a valid message",
      });
    }

    const answer = await ragService(message);

    res.json({
      answer,
    });
  } catch (error) {
    console.error("Chat Controller Error", error);

    return res.status(500).json({
      error: "Something went wrong while processing your message.",
    });
  }
};

export default chatController;
