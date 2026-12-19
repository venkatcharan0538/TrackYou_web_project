const mongoose = require("mongoose");
module.exports = mongoose.model("BodyScan", new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  scanType: { type: String, enum: ["pose", "posture"], default: "pose" },
  summary: String,
  measurements: { type: Map, of: Number },
  consentedAt: { type: Date, default: Date.now }
}, { timestamps: true }));
