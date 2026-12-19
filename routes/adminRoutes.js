const router = require("express").Router();
const { protect, adminOnly } = require("../middleware/auth");
const User = require("../models/User");
const Contact = require("../models/Contact");
const Workout = require("../models/Workout");
router.use(protect, adminOnly);
router.get("/stats", async (_req, res) => {
  const [users, messages, workouts] = await Promise.all([User.countDocuments(), Contact.countDocuments(), Workout.countDocuments()]);
  res.json({ users, messages, workouts });
});
router.get("/users", async (_req, res) => res.json(await User.find().select("name email role createdAt").sort({ createdAt: -1 }).limit(200)));
router.get("/messages", async (_req, res) => res.json(await Contact.find().sort({ createdAt: -1 }).limit(200)));
router.patch("/messages/:id", async (req, res) => {
  const item = await Contact.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json(item);
});
module.exports = router;
