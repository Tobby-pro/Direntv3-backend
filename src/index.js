// src/index.js
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const { authRoutes } = require("./routes/auth.routes");
const { googleRoutes } = require("./routes/google.routes");
const { db } = require("./lib/db");
const { users } = require("./lib/schema");
require("dotenv").config();

const app = express();

// ───────────── MIDDLEWARES ─────────────
app.use(cors());
app.use(helmet());
app.use(cookieParser());
app.use(express.json());

// ───────────── GLOBAL LOGGER ─────────────
// ✅ This logs every request hitting your backend
app.use((req, res, next) => {
  console.log("🔥 [BACKEND HIT]", req.method, req.url);
  console.log("🔥 Headers:", req.headers);
  next();
});

// ───────────── BASE ROUTE ─────────────
app.get("/", async (_req, res) => {
  try {
    const result = await db.select().from(users);
    res.json({ users: result });
  } catch (error) {
    console.error("❌ Error fetching users:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// ───────────── REGISTER ROUTES ─────────────
app.use("/api/auth", authRoutes);
app.use("/api/auth", googleRoutes);

// ───────────── START SERVER ─────────────
const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);

module.exports = app;
