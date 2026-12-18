
const express = require("express");
const mongoose = require("mongoose");

const Customer = require("../models/Customer");

const {
  checkJwt,
  requirePermissions,
} = require("../middleware/auth");

const router = express.Router();

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateCustomer(body) {
  const {
    name,
    email = "",
    phoneNumbers = [],
    company = "",
    notes = "",
  } = body || {};

  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.trim().length > 100
  ) {
    return "Please provide a valid customer name.";
  }

  if (
    typeof email !== "string" ||
    email.length > 254 ||
    (email.trim() && !emailPattern.test(email.trim()))
  ) {
    return "Please provide a valid email address.";
  }

  if (
    !Array.isArray(phoneNumbers) ||
    phoneNumbers.length > 20 ||
    phoneNumbers.some(
      (number) =>
        typeof number !== "string" ||
        !number.trim() ||
        number.trim().length > 30
    )
  ) {
    return "Please provide up to 20 valid phone numbers.";
  }

  if (
    typeof company !== "string" ||
    company.length > 150 ||
    typeof notes !== "string" ||
    notes.length > 3000
  ) {
    return "Company or notes exceed the allowed length.";
  }

  return null;
}

// GET all customers
router.get(
  "/",
  checkJwt,
  requirePermissions("read:customers"),
  async (req, res) => {
    try {
      const customers = await Customer.find()
        .sort({ createdAt: -1 })
        .lean();

      res.status(200).json({
        success: true,
        count: customers.length,
        customers,
      });
    } catch (error) {
      console.error("Get customers error:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to retrieve customers.",
      });
    }
  }
);

// ADD customer
router.post(
  "/",
  checkJwt,
  requirePermissions("create:customers"),
  async (req, res) => {
    try {
      const validationError = validateCustomer(req.body);

      if (validationError) {
        return res.status(400).json({
          success: false,
          message: validationError,
        });
      }

      const customer = await Customer.create({
        name: req.body.name.trim(),
        email: (req.body.email || "").trim().toLowerCase(),
        phoneNumbers: (req.body.phoneNumbers || []).map(
          (number) => number.trim()
        ),
        company: (req.body.company || "").trim(),
        notes: (req.body.notes || "").trim(),
      });

      res.status(201).json({
        success: true,
        message: "Customer added successfully.",
        customer,
      });
    } catch (error) {
      console.error("Add customer error:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to add customer.",
      });
    }
  }
);

// UPDATE customer
router.patch(
  "/:id",
  checkJwt,
  requirePermissions("update:customers"),
  async (req, res) => {
    try {
      const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid customer ID.",
        });
      }

      const validationError = validateCustomer(req.body);

      if (validationError) {
        return res.status(400).json({
          success: false,
          message: validationError,
        });
      }

      const customer = await Customer.findByIdAndUpdate(
        id,
        {
          name: req.body.name.trim(),
          email: (req.body.email || "").trim().toLowerCase(),
          phoneNumbers: (req.body.phoneNumbers || []).map(
            (number) => number.trim()
          ),
          company: (req.body.company || "").trim(),
          notes: (req.body.notes || "").trim(),
        },
        {
          new: true,
          runValidators: true,
        }
      );

      if (!customer) {
        return res.status(404).json({
          success: false,
          message: "Customer not found.",
        });
      }

      res.status(200).json({
        success: true,
        message: "Customer updated successfully.",
        customer,
      });
    } catch (error) {
      console.error("Update customer error:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to update customer.",
      });
    }
  }
);

// DELETE customer
router.delete(
  "/:id",
  checkJwt,
  requirePermissions("delete:customers"),
  async (req, res) => {
    try {
      const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid customer ID.",
        });
      }

      const customer = await Customer.findByIdAndDelete(id);

      if (!customer) {
        return res.status(404).json({
          success: false,
          message: "Customer not found.",
        });
      }

      res.status(200).json({
        success: true,
        message: "Customer deleted successfully.",
      });
    } catch (error) {
      console.error("Delete customer error:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to delete customer.",
      });
    }
  }
);

module.exports = router;
