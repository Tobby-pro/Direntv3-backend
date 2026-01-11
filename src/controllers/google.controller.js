// ./controllers/google.controller.js

const { OAuth2Client } = require("google-auth-library");
const { db } = require("../lib/db");
const { users } = require("../lib/schema");
const { eq } = require("drizzle-orm");
const { v4: uuid } = require("uuid");
const { generateJWT } = require("../helpers/jwt");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

async function googleLoginController(req, res) {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({ msg: "idToken is required" });
    }

    // Verify token from Google
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const googleId = payload.sub;
    const email = payload.email;
    const name = payload.name;
    const picture = payload.picture;

    // Check if user exists
    const existing = await db
      .select()
      .from(users)
      .where(eq(users.googleId, googleId));

    let user;

    if (existing.length > 0) {
      user = existing[0];
    } else {
      // Create new user
      const newUser = {
        id: uuid(),
        googleId,
        email,
        role: "USER",
        ninStatus: "UNVERIFIED",
        phone: null,
      };

      await db.insert(users).values(newUser);

      user = newUser;
    }

    // Create JWT
    const token = generateJWT({
      id: user.id,
      email: user.email,
      googleId: user.googleId,
    });

    return res.status(200).json({
      msg: "Google login successful",
      token,
      user,
    });

  } catch (err) {
    console.error("Google Auth error:", err);
    return res.status(500).json({
      msg: "Google authentication failed",
    });
  }
}

module.exports = { googleLoginController };
