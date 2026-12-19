
const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["created", "updated", "note_added", "converted"],
    required: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const customerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    phoneNumbers: {
      type: [String],
      default: [],
      validate: [
        {
          validator: (numbers) => numbers.length <= 20,
          message: "Maximum 20 phone numbers allowed.",
        },
        {
          validator: (numbers) =>
            numbers.every(
              (number) =>
                typeof number === "string" &&
                number.trim().length > 0 &&
                number.trim().length <= 30
            ),
          message: "Each phone number must be between 1 and 30 characters.",
        },
      ],
    },
    company: {
      type: String,
      default: "",
      trim: true,
      maxlength: 150,
    },
    notes: {
      type: String,
      default: "",
      trim: true,
      maxlength: 3000,
    },
    followUpDate: {
      type: Date,
      default: null,
    },
    followUpStatus: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending",
    },
    followUpNotes: {
      type: String,
      default: "",
      trim: true,
      maxlength: 500,
    },
    activities: {
      type: [activitySchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Customer", customerSchema);
