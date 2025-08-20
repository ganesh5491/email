// server/utils/emailSender.js
const nodemailer = require("nodemailer");

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const sendLoginSuccessEmail = async (user, userAgent) => {
  const transporter = createTransporter();

  const loginTime = new Date().toLocaleString();
  const message = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4a6fa5;">Login Successful</h2>
      <p>Hello ${user.name},</p>
      <p>You have successfully logged into your account.</p>
      <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Login Details:</strong></p>
        <p>Time: ${loginTime}</p>
        <p>Device: ${userAgent || "Unknown device"}</p>
      </div>
      <p>If this wasn't you, please contact our support team immediately.</p>
      <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
      <p style="color: #666; font-size: 12px;">
        This is an automated message. Please do not reply to this email.
      </p>
    </div>
  `;

  const mailOptions = {
    from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM_ADDRESS}>`,
    to: user.email,
    subject: "Successful Login Notification",
    html: message,
    text: `Hello ${user.name},\n\nYou have successfully logged in to your account at ${loginTime}.\n\nIf this wasn't you, please contact support immediately.`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Login success email sent to:", user.email);
  } catch (error) {
    console.error("Error sending login email:", error);
  }
};

module.exports = { sendLoginSuccessEmail };
