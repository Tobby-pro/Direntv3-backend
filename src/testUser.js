// testUser.js
require("dotenv").config();
const { db } = require("./lib/db");
const { users } = require("./lib/schema");
const { randomUUID } = require("crypto");

async function runTest() {
  try {
    const newUser = {
      id: randomUUID(),
      email: "testuser@example.com",
      phone: "+2348012345678",
      googleId: "google-test-id-123",
      role: "USER",
    };

    const inserted = await db.insert(users).values(newUser).returning();
    console.log("✅ Inserted user:", inserted);

    const allUsers = await db.select().from(users);
    console.log("📋 All users in DB:", allUsers);
  } catch (err) {
    console.error("❌ Error in test:", err);
  } finally {
    process.exit(0);
  }
}

runTest();
