const nodemailer = require("nodemailer");
exports.sendContactEmail = async ({ name, email, subject, message }) => {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP not configured; contact message is saved in MongoDB but email was not sent.");
    return false;
  }
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE || "true") === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
  await transporter.sendMail({
    from: `"TrackYou Website" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_TO || "charan16114@gmail.com",
    replyTo: email,
    subject: `[TrackYou Contact] ${subject}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`
  });
  return true;
};
