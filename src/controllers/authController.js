const User = require("../models/User");
const Otp = require("../models/Otp");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateUserId = require("../utils/generateUserId");
const generateOtp = require("../utils/generateOtp");
const sendEmail = require("../utils/sendEmail");

// Sign up to Create User

exports.signup = async (req, res) => {
  try {
    const {
      sponsorId: sponsor_id,
      firstName: first_name,
      lastName: last_name,
      email,
      mobile,
      country,
      password,
      confirmPassword: repeat_password,   
      position,
      registrationFee,
      termsAccepted
    } = req.body;

    if (
      !sponsor_id ||
      !first_name ||
      !last_name ||
      !country ||
      !email ||
      !password ||
      !repeat_password
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== repeat_password) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      user_id: generateUserId(),
      sponsor_id,
      first_name,
      last_name,
      country,
      email,
      password: hashedPassword,
      verified: false, // 🔥 IMPORTANT
    });

    res.status(201).json({
      message: "Signup successful. Please verify your account",
      user_id: user.user_id,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


// Login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // 🔥 MAIN LOGIC
  if (!user.verified) {
    return res.status(403).json({
      message: "User not verified",
      verified: false,
    });
  }

  const token = jwt.sign(
    { userId: user._id, user_id: user.user_id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token });
};


exports.sendVerifyOtp = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });

  if (user.verified)
    return res.json({ message: "User already verified" });

  const otp = generateOtp();

  await Otp.deleteMany({ email });

  await Otp.create({
    email,
    otp,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
  });

  await sendEmail(email, otp);

  res.json({ message: "Verification OTP sent" });
};

// Verify User Otp

exports.verifyUserOtp = async (req, res) => {
  const { email, otp } = req.body;

  const record = await Otp.findOne({ email, otp });
  if (!record) return res.status(400).json({ message: "Invalid OTP" });

  if (record.expiresAt < new Date())
    return res.status(400).json({ message: "OTP expired" });

  await User.updateOne({ email }, { verified: true });
  await Otp.deleteMany({ email });

  res.json({ message: "Account verified successfully 🎉" });
};


// Forget password

exports.forgotPasswordOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email)
      return res.status(400).json({ message: "Email required" });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "User not found" });

    const otp = generateOtp();

    await Otp.deleteMany({ email });

    await Otp.create({
      email,
      otp,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });

    await sendEmail(email, otp);

    res.json({ message: "Password reset OTP sent" });
  } catch (error) {
    console.error("Forgot Password Error ❌", error);
    res.status(500).json({ message: "Server error" });
  }
};


// RESET PASSWORD
exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, new_password, confirm_password } = req.body;

    if (!email || !otp || !new_password || !confirm_password) {
      return res.status(400).json({ message: "All fields required" });
    }

    if (new_password !== confirm_password) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    if (new_password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    const record = await Otp.findOne({ email, otp });
    if (!record)
      return res.status(400).json({ message: "Invalid OTP" });

    if (record.expiresAt < new Date())
      return res.status(400).json({ message: "OTP expired" });

    const hashedPassword = await bcrypt.hash(new_password, 10);

    await User.updateOne(
      { email },
      { password: hashedPassword }
    );

    await Otp.deleteMany({ email });

    res.json({ message: "Password reset successful 🎉" });
  } catch (error) {
    console.error("Reset Password Error ❌", error);
    res.status(500).json({ message: "Server error" });
  }
};
