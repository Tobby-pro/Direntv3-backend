// src/controllers/user.controller.js
const { db } = require("../lib/db");
const { users } = require("../lib/schema");
const { v4: uuidv4 } = require("uuid");
const { eq } = require("drizzle-orm");

async function upsertGoogleUser({ googleId, email, phone, role = "USER" }) {
  // Try insert first
  const inserted = await db
    .insert(users)
    .values({
      id: uuidv4(),
      googleId,
      email,
      phone: phone || null,
      role,
    })
    .onConflictDoNothing({ target: users.googleId })
    .returning();

  // If inserted, return new user
  if (inserted.length > 0) {
    return inserted[0];
  }

  // Else fetch existing user
  const existing = await db
    .select()
    .from(users)
    .where(eq(users.googleId, googleId));

  return existing[0];
}

module.exports = { upsertGoogleUser };
