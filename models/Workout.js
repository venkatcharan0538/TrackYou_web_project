const mongoose = require("mongoose");
module.exports = mongoose.model("Workout", new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  exercise: { type: String, required: true },
  sets: { type: Number, default: 3 },
  reps: { type: Number, default: 10 },
  durationMinutes: { type: Number, default: 0 },
  notes: String,
  completedAt: { type: Date, default: Date.now }
}, { timestamps: true }));
