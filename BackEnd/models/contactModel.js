// models/Contact.js
const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    replied: {
      type: Boolean,
      default: false, // Indicates whether the admin has replied
    },
    replyMessage: {
      type: String,
      default: '', // To store the reply message from the admin
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

const Contact = mongoose.model("Contact", contactSchema);

module.exports = Contact;