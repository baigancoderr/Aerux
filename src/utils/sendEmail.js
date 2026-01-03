const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

module.exports = async (to, otp) => {
  await transporter.sendMail({
    from: `"Aerux" <${process.env.EMAIL_USER}>`,
    to,
    subject: "Aerux Email Verification OTP",
    html: `
      <h2>Your OTP</h2>
      <h3>${otp}</h3>
      <p>Valid for 10  minutes</p>
    `,
  });
};
