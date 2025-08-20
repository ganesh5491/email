// server/controllers/emailController.js
const { sendEmail } = require("../utils/emailSender");

const sendLoginSuccessEmail = async (userEmail, userName) => {
  try {
    const result = await sendEmail({
      to: userEmail,
      subject: "Successful Login Notification",
      text: `Hello ${userName},\n\nYou have successfully logged in to your account at ${new Date().toLocaleString()}.`,
      html: `
        <div>
          <h2>Hello ${userName},</h2>
          <p>You have successfully logged in to your account.</p>
          <p>Login time: ${new Date().toLocaleString()}</p>
          <p>If this wasn't you, please contact support immediately.</p>
        </div>
      `,
    });

    return result;
  } catch (error) {
    console.error("Error in sendLoginSuccessEmail:", error);
    return { success: false, error: error.message };
  }
};

module.exports = { sendLoginSuccessEmail };
