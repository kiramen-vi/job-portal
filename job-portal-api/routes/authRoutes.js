const express = require("express");
const router = express.Router();
const {
  register,
  login,
  forgotPassword,
  resetPasswordWithOTP,
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPasswordWithOTP);

module.exports = router;
