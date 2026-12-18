
const mongoose = require("mongoose");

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
      trim: true,
      lowercase: true,
      default: "",
      maxlength: 254,
    },

    phoneNumbers: {
      type: [String],
      default: [],
      validate: {
        validator: function (numbers) {
          return (
            numbers.length <= 20 &&
            numbers.every(
              (number) =>
                typeof number === "string" &&
                number.trim().length > 0 &&
                number.trim().length <= 30
            )
          );
        },
        message: "Maximum 20 valid phone numbers are allowed.",
      },
    },

    company: {
      type: String,
      trim: true,
      default: "",
      maxlength: 150,
    },

    notes: {
      type: String,
      trim: true,
      default: "",
      maxlength: 3000,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Customer", customerSchema);
