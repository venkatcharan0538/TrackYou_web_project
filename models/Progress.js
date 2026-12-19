const mongoose = require("mongoose");
module.exports = mongoose.model("Progress", new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  weightKg: Number,
  heightCm: Number,
  note: String,
  recordedAt: { type: Date, default: Date.now }
}, { timestamps: true }));
