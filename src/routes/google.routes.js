// src/routes/google.routes.js
const express = require("express");
const router = express.Router();
const { upsertGoogleUser } = require("../controllers/user.controller");

// POST /api/auth/google
router.post("/google", async (req, res) => {
  try {
    console.log("🔥 Incoming Google user:", req.body);

    const { googleId, email, phone } = req.body;

    if (!googleId) {
      return res.status(400).json({ error: "googleId is required" });
    }
    
    const user = await upsertGoogleUser({ googleId, email, phone });

    console.log("✅ User upserted in DB:", user);
    res.json(user);
  } catch (error) {
    console.error("❌ Google upsert failed:", error);
    res.status(500).json({ error: "Failed to upsert user" });
  }
});

module.exports = { googleRoutes: router };
