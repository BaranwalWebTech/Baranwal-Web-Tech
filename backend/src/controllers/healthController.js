
const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    message: "BWT Backend is running successfully!",
  });
};

module.exports = { getHealth };
