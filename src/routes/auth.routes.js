// src/routes/auth.routes.js or .cjs
const { Router } = require("express");
const { sendOtpController, verifyOtpController } = require("../controllers/auth.controller");

const router = Router();

router.post("/send-otp", sendOtpController);
router.post("/verify-otp", verifyOtpController);

// CommonJS export
module.exports = { authRoutes: router };
