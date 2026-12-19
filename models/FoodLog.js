const mongoose = require("mongoose");
module.exports = mongoose.model("FoodLog", new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  calories: { type: Number, default: 0 },
  protein: { type: Number, default: 0 },
  carbs: { type: Number, default: 0 },
  fat: { type: Number, default: 0 },
  loggedAt: { type: Date, default: Date.now }
}, { timestamps: true }));
