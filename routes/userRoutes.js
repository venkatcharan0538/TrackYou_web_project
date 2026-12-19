const router = require("express").Router();
const { protect } = require("../middleware/auth");
const User = require("../models/User");
router.get("/me", protect, (req, res) => res.json({ user: req.user }));
router.patch("/me", protect, async (req, res) => {
  const allowed = ["name", "heightCm", "weightKg", "goal"];
  allowed.forEach(k => { if (req.body[k] !== undefined) req.user[k] = req.body[k]; });
  await req.user.save();
  res.json({ user: req.user });
});
module.exports = router;
