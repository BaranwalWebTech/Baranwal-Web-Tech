
const express = require("express");
const mongoose = require("mongoose");

const Contact = require("../models/Contact");
const {
  checkJwt,
  requirePermissions,
} = require("../middleware/auth");

const router = express.Router();

// Get all enquiries
router.get(
  "/contacts",
  checkJwt,
  requirePermissions("read:contacts"),
  async (req, res) => {
    try {
      const contacts = await Contact.find()
        .sort({ createdAt: -1 })
        .lean();

      res.status(200).json({
        success: true,
        count: contacts.length,
        contacts,
      });
    } catch (error) {
      console.error("Get contacts error:", error.message);
      res.status(500).json({
        success: false,
        message: "Unable to retrieve enquiries.",
      });
    }
  }
);

// Delete an enquiry
router.delete(
  "/contacts/:id",
  checkJwt,
  requirePermissions("delete:contacts"),
  async (req, res) => {
    try {
      const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid enquiry ID.",
        });
      }

      const contact = await Contact.findByIdAndDelete(id);

      if (!contact) {
        return res.status(404).json({
          success: false,
          message: "Enquiry not found.",
        });
      }

      res.status(200).json({
        success: true,
        message: "Enquiry deleted successfully.",
      });
    } catch (error) {
      console.error("Delete enquiry error:", error.message);
      res.status(500).json({
        success: false,
        message: "Unable to delete enquiry.",
      });
    }
  }
);

module.exports = router;
