// src/lib/db.js
const { Pool } = require("pg");
const { drizzle } = require("drizzle-orm/node-postgres");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // make sure this is set in .env
});

const db = drizzle(pool);

module.exports = { db };
