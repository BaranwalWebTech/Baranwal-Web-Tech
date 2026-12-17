
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");
const mongoose = require("mongoose");

const Contact = require("./src/models/Contact");

dotenv.config();

// Load Auth0 middleware AFTER dotenv.config()
const { checkJwt, requirePermissions } = require("./src/middleware/auth");

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) {
      return callback(null, true);
    }

    const allowedOrigins = [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ];

    const isAllowed =
      allowedOrigins.includes(origin) ||
      /^https:\/\/[a-zA-Z0-9-]+-5173\.app\.github\.dev$/.test(origin);

    if (isAllowed) {
      callback(null, true);
    } else {
      console.log("Blocked CORS origin:", origin);
      callback(new Error("Origin not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));

app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);

app.use(express.json({ limit: "10kb" }));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BWT Backend is running successfully!",
    database:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

// PUBLIC CONTACT API
// Visitors do not need to log in to submit inquiries.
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
    const cleanPhone = typeof phone === "string" ? phone.trim() : null;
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

// ADMIN API: Get all contact inquiries
// Requires the read:contacts permission.
app.get(
  "/api/admin/contacts",
  checkJwt,
  requirePermissions("read:contacts"),
  async (req, res) => {
    try {
      const contacts = await Contact.find()
        .sort({ createdAt: -1 })
        .lean();

      return res.status(200).json({
        success: true,
        count: contacts.length,
        contacts,
      });
    } catch (error) {
      console.error("Admin contacts error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Unable to retrieve contact inquiries.",
      });
    }
  }
);

// ADMIN API: Delete a contact inquiry
// Requires the delete:contacts permission.
app.delete(
  "/api/admin/contacts/:id",
  checkJwt,
  requirePermissions("delete:contacts"),
  async (req, res) => {
    try {
      const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid contact ID.",
        });
      }

      const deletedContact = await Contact.findByIdAndDelete(id);

      if (!deletedContact) {
        return res.status(404).json({
          success: false,
          message: "Contact inquiry not found.",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Contact inquiry deleted successfully.",
      });
    } catch (error) {
      console.error("Delete contact error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Unable to delete this contact inquiry.",
      });
    }
  }
);

// Central error handler
app.use((error, req, res, next) => {
  console.error("Server error:", error.message);

  if (res.headersSent) {
    return next(error);
  }

  // Preserve authentication and authorization status codes.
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

  return res.status(statusCode >= 400 && statusCode < 500 ? statusCode : 500).json({
    success: false,
    message: "Server error. Please try again later.",
  });
});

// Connect MongoDB first, then start server
async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing from backend/.env");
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
