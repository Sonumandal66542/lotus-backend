// Model/quoteModel.js
const mongoose = require("mongoose");

const quoteSchema = new mongoose.Schema({
  type: String,
  // startDate: String,
  // addressLine1: String,
  // addressLine2: String,
  // city: String,
  // state: String,
  // zip: String,
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  message: String,
  consentMarketing: Boolean,
  // consentSMS: Boolean,
}, { timestamps: true });

module.exports = mongoose.model("Quote", quoteSchema);