
const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema({
  name: String,
  email: String,
  skills: [String],
  experience: Number,
  resumeUrl: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Candidate", candidateSchema);
