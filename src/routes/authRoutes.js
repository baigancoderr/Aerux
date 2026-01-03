const express = require("express");
const router = express.Router();

const {
  signup,
  sendVerifyOtp,
  login,verifyUserOtp,forgotPasswordOtp,resetPassword,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/signup", signup);
router.post("/login", login);
router.post("/send-verify-otp", sendVerifyOtp);
router.post("/verify-user", verifyUserOtp);


router.post("/forgot-password", forgotPasswordOtp);
router.post("/reset-password", resetPassword);



router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route working ✅",
    user: req.user,
  });
});

module.exports = router;
