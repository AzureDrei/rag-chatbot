const chatController = async (req, res) => {
  const { message } = req.body;

  const answer = await ragService(message);

  res.json({
    answer,
  });
};
