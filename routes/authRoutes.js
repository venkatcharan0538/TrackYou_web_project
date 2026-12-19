const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");
const { protect } = require("../middleware/auth");
const nodemailer = require("nodemailer");

const sign = user => jwt.sign({ id: user._id }, process.env.JWT_SECRET || "local-development-secret-change-me", { expiresIn: "7d" });
const publicUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role, heightCm: user.heightCm, weightKg: user.weightKg, goal: user.goal });

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8) return res.status(400).json({ message: "Enter name, valid email and a password of at least 8 characters." });
    if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ message: "An account with this email already exists." });
    const admins = (process.env.ADMIN_EMAILS || "").toLowerCase().split(",").map(x => x.trim());
    const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 12), role: admins.includes(email.toLowerCase()) ? "admin" : "user" });
    res.status(201).json({ token: sign(user), user: publicUser(user) });
  } catch (e) { res.status(500).json({ message: "Could not create account." }); }
});
router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: (req.body.email || "").toLowerCase() });
  if (!user || !user.passwordHash || !(await bcrypt.compare(req.body.password || "", user.passwordHash))) return res.status(401).json({ message: "Email or password is incorrect." });
  res.json({ token: sign(user), user: publicUser(user) });
});
router.post("/google", async (req, res) => {
  try {
    if (!process.env.GOOGLE_CLIENT_ID) return res.status(503).json({ message: "Google sign-in is not configured yet." });
    const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    const ticket = await client.verifyIdToken({ idToken: req.body.credential, audience: process.env.GOOGLE_CLIENT_ID });
    const p = ticket.getPayload();
    let user = await User.findOne({ email: p.email.toLowerCase() });
    if (!user) user = await User.create({ name: p.name || "TrackYou User", email: p.email.toLowerCase(), googleId: p.sub });
    if (!user.googleId) { user.googleId = p.sub; await user.save(); }
    res.json({ token: sign(user), user: publicUser(user) });
  } catch { res.status(401).json({ message: "Google sign-in could not be verified." }); }
});
router.post("/forgot-password", async (req, res) => {
  const email = (req.body.email || "").toLowerCase();
  const user = await User.findOne({ email });
  // Same response whether account exists or not.
  if (user && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const token = crypto.randomBytes(32).toString("hex");
    user.resetTokenHash = crypto.createHash("sha256").update(token).digest("hex");
    user.resetTokenExpires = Date.now() + 30 * 60 * 1000;
    await user.save();
    const transporter = nodemailer.createTransport({ host: process.env.SMTP_HOST || "smtp.gmail.com", port: Number(process.env.SMTP_PORT || 465), secure: String(process.env.SMTP_SECURE || "true") === "true", auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
    const link = `${process.env.CLIENT_URL || "http://localhost:5000"}/reset-password.html?token=${token}`;
    await transporter.sendMail({ from: process.env.SMTP_USER, to: email, subject: "Reset your TrackYou password", text: `Reset your password within 30 minutes: ${link}` });
  }
  res.json({ message: "If an account exists and email is configured, a reset link will be sent." });
});
router.post("/reset-password", async (req, res) => {
  const hash = crypto.createHash("sha256").update(req.body.token || "").digest("hex");
  const user = await User.findOne({ resetTokenHash: hash, resetTokenExpires: { $gt: Date.now() } });
  if (!user || !req.body.password || req.body.password.length < 8) return res.status(400).json({ message: "Reset link is invalid or expired, or password is too short." });
  user.passwordHash = await bcrypt.hash(req.body.password, 12);
  user.resetTokenHash = undefined; user.resetTokenExpires = undefined;
  await user.save();
  res.json({ message: "Password updated. You can now sign in." });
});
router.get("/me", protect, (req, res) => res.json({ user: publicUser(req.user) }));
module.exports = router;
