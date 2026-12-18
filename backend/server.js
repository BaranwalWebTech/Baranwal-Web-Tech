
const express = require("express");
const dotenv = require("dotenv");
const helmet = require("helmet");
const mongoose = require("mongoose");

dotenv.config();

// Import models and routes AFTER loading environment variables
const Contact = require("./src/models/Contact");
const adminRoutes = require("./src/routes/adminRoutes");
const customerRoutes = require("./src/routes/customerRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://psychic-zebra-p7qj9g66x6vq29w7w-5173.app.github.dev",
];

function isAllowedOrigin(origin) {
  if (!origin) return true;

  const isExplicitlyAllowed = allowedOrigins.includes(origin);

  const isCodespacesFrontend =
    /^https:\/\/[a-zA-Z0-9-]+-5173\.app\.github\.dev$/.test(origin);

  return isExplicitlyAllowed || isCodespacesFrontend;
}

// CORS middleware
app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (origin && !isAllowedOrigin(origin)) {
    console.log("Blocked CORS origin:", origin);

    return res.status(403).json({
      success: false,
      message: "Origin not allowed.",
    });
  }

  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }

  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PATCH, DELETE, OPTIONS"
  );

  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );

  res.setHeader("Access-Control-Max-Age", "86400");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

// Security middleware
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);

// Parse JSON requests
app.use(express.json({ limit: "10kb" }));

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BWT Backend is running successfully!",
    database:
      mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected",
  });
});

// Public Contact API
app.post("/api/contact", async (req, res) => {
  try {
    const {
      name,
      email,
      phone = "",
      subject = "",
      message,
    } = req.body || {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid contact details.",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone =
      typeof phone === "string" ? phone.trim() : null;
    const cleanSubject =
      typeof subject === "string" ? subject.trim() : null;
    const cleanMessage = message.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !cleanName ||
      !cleanEmail ||
      !cleanMessage ||
      !emailPattern.test(cleanEmail)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid name, email and message.",
      });
    }

    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanMessage.length > 5000 ||
      cleanPhone === null ||
      cleanPhone.length > 30 ||
      cleanSubject === null ||
      cleanSubject.length > 150
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields exceed the allowed length.",
      });
    }

    const savedContact = await Contact.create({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      subject: cleanSubject,
      message: cleanMessage,
    });

    console.log("New contact inquiry saved:", savedContact._id);

    return res.status(201).json({
      success: true,
      message: "Your inquiry has been saved successfully!",
      contactId: savedContact._id,
    });
  } catch (error) {
    console.error("Contact API error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to save your inquiry. Please try again later.",
    });
  }
});

// Admin contact routes
app.use("/api/admin", adminRoutes);

// Admin customer management routes
app.use("/api/admin/customers", customerRoutes);

// Global error handler
app.use((error, req, res, next) => {
  console.error("Server error:", error.message);

  if (res.headersSent) {
    return next(error);
  }

  const statusCode = error.status || error.statusCode || 500;

  if (statusCode === 401) {
    return res.status(401).json({
      success: false,
      message: "Authentication required. Please sign in.",
    });
  }

  if (statusCode === 403) {
    return res.status(403).json({
      success: false,
      message: "You do not have permission to perform this action.",
    });
  }

  return res
    .status(
      statusCode >= 400 && statusCode < 500 ? statusCode : 500
    )
    .json({
      success: false,
      message: "Server error. Please try again later.",
    });
});

// Start backend server
async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing from backend/.env");
    }

    if (!process.env.AUTH0_DOMAIN || !process.env.AUTH0_AUDIENCE) {
      throw new Error("Auth0 environment variables are missing.");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected successfully!");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`BWT Backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Backend startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
