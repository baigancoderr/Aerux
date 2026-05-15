import api from "./axios";

// Signup
export const signup = (data) =>
  api.post("/auth/signup", data);

// Login
export const login = (data) =>
  api.post("/auth/login", data);

// Send Verify OTP
export const sendVerifyOtp = (email) =>
  api.post("/auth/send-verify-otp", { email });

// Verify OTP
export const verifyUserOtp = (data) =>
  api.post("/auth/verify-otp", data);

// Forgot Password OTP
export const forgotPasswordOtp = (email) =>
  api.post("/auth/forgot-password", { email });

// Verify Forgot Password OTP
export const verifyForgotPasswordOtp = (data) =>
  api.post("/auth/verify-forgot-password-otp", data);

// Reset Password
export const resetPassword = (data) =>
  api.post("/auth/reset-password", data);

// Update Payment Type
export const updatePaymentType = (data) =>
  api.post("/auth/update-payment-type", data);

// Send Contact Message
export const sendContactMessage = (data) =>
  api.post("/auth/contact", data);

// Change Password (authenticated users)
export const changePassword = (data) =>
  api.post("/auth/change-password", data);

// api/user.js
export const getUserProfile = (page = 1, limit = 5) =>
  api.get(`/auth/profile?page=${page}&limit=${limit}`);
