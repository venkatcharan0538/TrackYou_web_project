const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String },
  googleId: String,
  role: { type: String, enum: ["user", "admin"], default: "user" },
  heightCm: Number,
  weightKg: Number,
  goal: { type: String, default: "Build healthy habits" },
  resetTokenHash: String,
  resetTokenExpires: Date
}, { timestamps: true });
module.exports = mongoose.model("User", schema);
