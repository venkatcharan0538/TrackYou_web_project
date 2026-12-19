const router = require("express").Router();
const Progress = require("../models/Progress");
const { protect } = require("../middleware/auth");
router.use(protect);
router.get("/", async (req, res) => res.json(await Progress.find({ user: req.user._id }).sort({ recordedAt: -1 }).limit(100)));
router.post("/", async (req, res) => {
  const { weightKg, heightCm, note } = req.body;
  if (!weightKg && !heightCm) return res.status(400).json({ message: "Enter a weight or height measurement." });
  res.status(201).json(await Progress.create({ user: req.user._id, weightKg, heightCm, note }));
});
module.exports = router;
