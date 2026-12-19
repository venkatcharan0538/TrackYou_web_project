const router = require("express").Router();
const Workout = require("../models/Workout");
const { protect } = require("../middleware/auth");
router.use(protect);
router.get("/", async (req, res) => res.json(await Workout.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(100)));
router.post("/", async (req, res) => {
  const { exercise, sets, reps, durationMinutes, notes } = req.body;
  if (!exercise) return res.status(400).json({ message: "Exercise name is required." });
  res.status(201).json(await Workout.create({ user: req.user._id, exercise, sets, reps, durationMinutes, notes }));
});
router.delete("/:id", async (req, res) => {
  const result = await Workout.deleteOne({ _id: req.params.id, user: req.user._id });
  res.json({ deleted: result.deletedCount === 1 });
});
module.exports = router;
