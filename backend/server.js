
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BWT Backend is running successfully!",
  });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`BWT Backend running on port ${PORT}`);
});
