
const express = require("express");
const mongoose = require("mongoose");

const Customer = require("../models/Customer");
const Contact = require("../models/Contact");

const {
  checkJwt,
  requirePermissions,
} = require("../middleware/auth");

const router = express.Router();

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ==========================================
// CUSTOMER VALIDATION
// ==========================================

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

// ==========================================
// FOLLOW-UP VALIDATION
// ==========================================

function validateFollowUp(body) {
  const {
    followUpDate,
    followUpStatus,
    followUpNotes,
  } = body || {};

  if (
    followUpDate !== undefined &&
    followUpDate !== null &&
    followUpDate !== ""
  ) {
    const date = new Date(followUpDate);

    if (Number.isNaN(date.getTime())) {
      return "Please provide a valid follow-up date.";
    }
  }

  if (
    followUpStatus !== undefined &&
    !["pending", "completed"].includes(followUpStatus)
  ) {
    return "Follow-up status must be pending or completed.";
  }

  if (
    followUpNotes !== undefined &&
    (typeof followUpNotes !== "string" ||
      followUpNotes.length > 500)
  ) {
    return "Follow-up notes must be up to 500 characters.";
  }

  return null;
}

// ==========================================
// GET ALL CUSTOMERS
// ==========================================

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

// ==========================================
// GET CUSTOMER FOLLOW-UPS
// ==========================================

router.get(
  "/follow-ups",
  checkJwt,
  requirePermissions("read:customers"),
  async (req, res) => {
    try {
      const { status } = req.query;

      const filter = {
        followUpDate: { $ne: null },
      };

      if (status === "pending" || status === "completed") {
        filter.followUpStatus = status;
      }

      const customers = await Customer.find(filter)
        .sort({ followUpDate: 1 })
        .lean();

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const followUps = customers.map((customer) => {
        const followUpDate = new Date(customer.followUpDate);

        const overdue =
          customer.followUpStatus === "pending" &&
          followUpDate < today;

        return {
          ...customer,
          isOverdue: overdue,
        };
      });

      res.status(200).json({
        success: true,
        count: followUps.length,
        followUps,
      });
    } catch (error) {
      console.error("Get follow-ups error:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to retrieve customer follow-ups.",
      });
    }
  }
);

// ==========================================
// ADD CUSTOMER
// ==========================================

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

      const followUpError = validateFollowUp(req.body);

      if (followUpError) {
        return res.status(400).json({
          success: false,
          message: followUpError,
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

        followUpDate:
          req.body.followUpDate || null,

        followUpStatus:
          req.body.followUpDate
            ? req.body.followUpStatus || "pending"
            : "pending",

        followUpNotes:
          (req.body.followUpNotes || "").trim(),

        activities: [
          {
            type: "created",
            description: "Customer was created.",
          },
          ...(req.body.notes && req.body.notes.trim()
            ? [
                {
                  type: "note_added",
                  description: "Initial customer notes were added.",
                },
              ]
            : []),
        ],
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


router.post(
  "/convert/:contactId",
  checkJwt,
  requirePermissions("create:customers"),
  async (req, res) => {
    try {
      const { contactId } = req.params;

      if (!mongoose.Types.ObjectId.isValid(contactId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid enquiry ID.",
        });
      }

      const result = await mongoose.connection.transaction(
        async (session) => {
          const contact = await Contact.findById(contactId).session(session);

          if (!contact) {
            return { notFound: true };
          }

          if (contact.status === "converted" && contact.convertedCustomer) {
            const linkedCustomer = await Customer.findById(
              contact.convertedCustomer
            ).session(session);

            if (linkedCustomer) {
              return {
                customer: linkedCustomer,
                contact,
                alreadyConverted: true,
                existingCustomer: true,
              };
            }
          }

          const email = (contact.email || "").trim().toLowerCase();
          const phone = (contact.phone || "").trim();

          const duplicateConditions = [];

          if (email) duplicateConditions.push({ email });
          if (phone) duplicateConditions.push({ phoneNumbers: phone });

          let customer = null;
          let existingCustomer = false;

          if (duplicateConditions.length > 0) {
            customer = await Customer.findOne({
              $or: duplicateConditions,
            }).session(session);

            existingCustomer = Boolean(customer);
          }

          const rawEnquiryNotes = [
            contact.subject ? `Enquiry subject: ${contact.subject}` : "",
            contact.message ? `Enquiry message: ${contact.message}` : "",
          ]
            .filter(Boolean)
            .join("\n\n");

          const notesLimit = 3000;
          const marker = "\n[Truncated]";

          const safeEnquiryNotes =
            rawEnquiryNotes.length > notesLimit
              ? rawEnquiryNotes.slice(0, notesLimit - marker.length).trimEnd() +
                marker
              : rawEnquiryNotes;

          if (!customer) {
            const createdCustomers = await Customer.create(
              [
                {
                  name: contact.name,
                  email,
                  phoneNumbers: phone ? [phone] : [],
                  company: "",
                  notes: safeEnquiryNotes,
                  followUpDate: null,
                  followUpStatus: "pending",
                  followUpNotes: "",
                  activities: [
                    {
                      type: "created",
                      description:
                        "Customer was created from a website enquiry.",
                    },
                    {
                      type: "converted",
                      description:
                        "Website enquiry was converted into a customer.",
                    },
                    ...(safeEnquiryNotes
                      ? [
                          {
                            type: "note_added",
                            description:
                              "Original website enquiry details were saved.",
                          },
                        ]
                      : []),
                  ],
                },
              ],
              { session }
            );

            customer = createdCustomers[0];
          } else {
            customer.activities.push({
              type: "converted",
              description:
                "A website enquiry was linked to this existing customer.",
            });

            const currentNotes = (customer.notes || "").trim();
            const separator = currentNotes ? "\n\n" : "";
            const availableCharacters =
              notesLimit - currentNotes.length - separator.length;

            let appendedNotes = "";

            if (availableCharacters > 0 && safeEnquiryNotes) {
              if (safeEnquiryNotes.length > availableCharacters) {
                if (availableCharacters > marker.length) {
                  appendedNotes =
                    safeEnquiryNotes
                      .slice(0, availableCharacters - marker.length)
                      .trimEnd() + marker;
                } else {
                  appendedNotes = safeEnquiryNotes.slice(
                    0,
                    availableCharacters
                  );
                }
              } else {
                appendedNotes = safeEnquiryNotes;
              }
            }

            if (appendedNotes) {
              customer.notes = currentNotes + separator + appendedNotes;

              customer.activities.push({
                type: "note_added",
                description:
                  "Website enquiry details were added to customer notes.",
              });
            }

            await customer.save({ session });
          }

          contact.status = "converted";
          contact.convertedCustomer = customer._id;
          contact.convertedAt = new Date();

          await contact.save({ session });

          return {
            customer,
            contact,
            alreadyConverted: false,
            existingCustomer,
          };
        }
      );

      if (result.notFound) {
        return res.status(404).json({
          success: false,
          message: "Contact enquiry not found.",
        });
      }

      return res.status(200).json({
        success: true,
        message: result.alreadyConverted
          ? "This enquiry is already converted."
          : result.existingCustomer
            ? "Enquiry linked to existing customer successfully."
            : "Enquiry converted into customer successfully.",
        customer: result.customer,
        contact: result.contact,
        alreadyConverted: result.alreadyConverted,
      });
    } catch (error) {
      console.error("Convert enquiry error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Unable to convert enquiry into customer.",
      });
    }
  }
);

// ==========================================
// UPDATE CUSTOMER FOLLOW-UP
// ==========================================

router.patch(
  "/:id/follow-up",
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

      const validationError = validateFollowUp(req.body);

      if (validationError) {
        return res.status(400).json({
          success: false,
          message: validationError,
        });
      }

      const customer = await Customer.findById(id);

      if (!customer) {
        return res.status(404).json({
          success: false,
          message: "Customer not found.",
        });
      }

      const {
        followUpDate,
        followUpStatus,
        followUpNotes,
      } = req.body || {};

      if (followUpDate !== undefined) {
        customer.followUpDate =
          followUpDate === null || followUpDate === ""
            ? null
            : new Date(followUpDate);
      }

      if (followUpStatus !== undefined) {
        customer.followUpStatus = followUpStatus;
      } else if (
        followUpDate !== undefined &&
        followUpDate !== null &&
        followUpDate !== ""
      ) {
        customer.followUpStatus = "pending";
      }

      if (followUpNotes !== undefined) {
        customer.followUpNotes = followUpNotes.trim();
      }

      if (!customer.followUpDate) {
        customer.followUpStatus = "pending";
      }

      customer.activities.push({
        type: "updated",
        description: "Customer follow-up details were updated.",
      });

      await customer.save();

      res.status(200).json({
        success: true,
        message: "Customer follow-up updated successfully.",
        customer,
      });
    } catch (error) {
      console.error("Update follow-up error:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to update customer follow-up.",
      });
    }
  }
);

// ==========================================
// UPDATE CUSTOMER
// ==========================================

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

      const customer = await Customer.findById(id);

      if (!customer) {
        return res.status(404).json({
          success: false,
          message: "Customer not found.",
        });
      }

      const oldNotes = customer.notes || "";
      const newNotes = (req.body.notes || "").trim();

      customer.name = req.body.name.trim();
      customer.email = (req.body.email || "").trim().toLowerCase();

      customer.phoneNumbers = (req.body.phoneNumbers || []).map(
        (number) => number.trim()
      );

      customer.company = (req.body.company || "").trim();
      customer.notes = newNotes;

      customer.activities.push({
        type: "updated",
        description: "Customer details were updated.",
      });

      if (oldNotes !== newNotes && newNotes) {
        customer.activities.push({
          type: "note_added",
          description: "Customer notes were added or changed.",
        });
      }

      await customer.save();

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

// ==========================================
// ADD ACTIVITY / NOTE
// ==========================================

router.post(
  "/:id/activities",
  checkJwt,
  requirePermissions("update:customers"),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { description } = req.body || {};

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid customer ID.",
        });
      }

      if (
        typeof description !== "string" ||
        !description.trim() ||
        description.trim().length > 500
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide an activity note up to 500 characters.",
        });
      }

      const customer = await Customer.findById(id);

      if (!customer) {
        return res.status(404).json({
          success: false,
          message: "Customer not found.",
        });
      }

      customer.activities.push({
        type: "note_added",
        description: description.trim(),
      });

      await customer.save();

      res.status(201).json({
        success: true,
        message: "Customer activity added successfully.",
        customer,
      });
    } catch (error) {
      console.error("Add customer activity error:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to add customer activity.",
      });
    }
  }
);

// ==========================================
// DELETE CUSTOMER
// ==========================================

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
