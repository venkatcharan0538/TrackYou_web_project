const router = require("express").Router();
const Contact = require("../models/Contact");
const { sendContactEmail } = require("../services/emailService");
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message || message.length > 5000) return res.status(400).json({ message: "Please complete all fields. Message must be under 5,000 characters." });
    const record = await Contact.create({ name, email, subject, message });
    let emailSent = false;
    try { emailSent = await sendContactEmail({ name, email, subject, message }); }
    catch (e) { console.error("Contact email failed:", e.message); }
    res.status(201).json({ message: emailSent ? "Message sent successfully. Thank you!" : "Message saved. Email delivery is not configured yet.", emailSent, id: record._id });
  } catch { res.status(500).json({ message: "Could not submit your message." }); }
});
module.exports = router;
