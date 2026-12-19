const router = require("express").Router();
const FoodLog = require("../models/FoodLog");
const { protect } = require("../middleware/auth");
router.use(protect);
router.get("/", async (req, res) => res.json(await FoodLog.find({ user: req.user._id }).sort({ loggedAt: -1 }).limit(100)));
router.post("/", async (req, res) => {
  if (!req.body.name) return res.status(400).json({ message: "Food name is required." });
  res.status(201).json(await FoodLog.create({ user: req.user._id, ...req.body }));
});
module.exports = router;
