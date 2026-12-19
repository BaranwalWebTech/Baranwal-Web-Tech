
const express = require("express");
const dotenv = require("dotenv");
const helmet = require("helmet");
const mongoose = require("mongoose");
const { rateLimit } = require("express-rate-limit");

dotenv.config();

const Contact = require("./src/models/Contact");
const adminRoutes = require("./src/routes/adminRoutes");
const customerRoutes = require("./src/routes/customerRoutes");

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === "production";

app.disable("x-powered-by");

// --------------------------------------------------
// CORS: allow only configured website origins
// --------------------------------------------------

const configuredOrigins = (process.env.CLIENT_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

const developmentOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://psychic-zebra-p7qj9g66x6vq29w7w-5173.app.github.dev",
];

function isAllowedOrigin(origin) {
  if (!origin) return true;

  const normalizedOrigin = origin.replace(/\/$/, "");

  if (configuredOrigins.includes(normalizedOrigin)) {
    return true;
  }

  if (!isProduction && developmentOrigins.includes(normalizedOrigin)) {
    return true;
  }

  // Dynamic Codespaces URLs are accepted only during development.
  if (
    !isProduction &&
    /^https:\/\/[a-zA-Z0-9-]+-5173\.app\.github\.dev$/.test(origin)
  ) {
    return true;
  }

  return false;
}

app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (origin && !isAllowedOrigin(origin)) {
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

// --------------------------------------------------
// Security headers and request parsing
// --------------------------------------------------

app.use(helmet());

app.use(express.json({ limit: "10kb" }));

// --------------------------------------------------
// Rate limiting
// --------------------------------------------------

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 120,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many contact submissions. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// --------------------------------------------------
// Health check: do not expose database details
// --------------------------------------------------

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BWT API is running.",
  });
});

// --------------------------------------------------
// Public contact form
// --------------------------------------------------

app.post("/api/contact", contactLimiter, async (req, res) => {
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
      typeof message !== "string" ||
      typeof phone !== "string" ||
      typeof subject !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid contact details.",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    const cleanSubject = subject.trim();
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
      cleanPhone.length > 30 ||
      cleanSubject.length > 150 ||
      cleanMessage.length > 5000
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
    });
  } catch (error) {
    console.error("Contact API error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to save your inquiry. Please try again later.",
    });
  }
});

// --------------------------------------------------
// Protected admin routes
// --------------------------------------------------

app.use("/api/admin", adminRoutes);
app.use("/api/admin/customers", customerRoutes);

// --------------------------------------------------
// Not found handler
// --------------------------------------------------

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found.",
  });
});

// --------------------------------------------------
// Global error handler
// --------------------------------------------------

app.use((error, req, res, next) => {
  console.error("Server error:", error.message);

  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      success: false,
      message: "Request is too large.",
    });
  }

  if (error instanceof SyntaxError && error.status === 400) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request.",
    });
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

  return res.status(
    statusCode >= 400 && statusCode < 500 ? statusCode : 500
  ).json({
    success: false,
    message: "Server error. Please try again later.",
  });
});

// --------------------------------------------------
// Start server
// --------------------------------------------------

async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing from backend/.env");
    }

    if (!process.env.AUTH0_DOMAIN || !process.env.AUTH0_AUDIENCE) {
      throw new Error("Auth0 environment variables are missing.");
    }

    if (isProduction && configuredOrigins.length === 0) {
      throw new Error(
        "CLIENT_ORIGINS must contain your production frontend URL."
      );
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected successfully.");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`BWT Backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Backend startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
