// src/lib/schema.js
const {
  pgTable,
  text,
  integer,
  boolean,
  timestamp,
  uniqueIndex,
} = require("drizzle-orm/pg-core");

// === ENUMS ===
const UserRole = {
  USER: "USER",
  PROVIDER: "PROVIDER",
  ADMIN: "ADMIN",
};

const VerificationStatus = {
  UNVERIFIED: "UNVERIFIED",
  PENDING: "PENDING",
  VERIFIED: "VERIFIED",
};

// =====================
// USER TABLE
// =====================
const users = pgTable(
  "users",
  {
    id: text("id").primaryKey(),
    phone: text("phone"),
    email: text("email"),
    googleId: text("google_id"),
    role: text("role").default("USER"),
    nin: text("nin"),
    ninStatus: text("nin_status").default("UNVERIFIED"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
  },
  (table) => ({
    // ✅ THIS is the real UNIQUE constraint
    googleIdUnique: uniqueIndex("users_google_id_unique").on(
      table.googleId
    ),
  })
);

// =====================
// PROVIDER PROFILE TABLE
// =====================
const providers = pgTable(
  "providers",
  {
    id: text("id").primaryKey(),
    userId: text("user_id"),
    businessName: text("business_name"),
    address: text("address"),
    verified: boolean("verified").default(false),
  },
  (table) => ({
    userIdUnique: uniqueIndex("providers_user_id_unique").on(
      table.userId
    ),
  })
);

// =====================
// PROPERTY TABLE
// =====================
const properties = pgTable("properties", {
  id: text("id").primaryKey(),
  providerId: text("provider_id"),
  title: text("title"),
  description: text("description"),
  price: integer("price"),
  location: text("location"),
  images: text("images").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

// =====================
// PHONE OTP TABLE
// =====================
const phoneOTP = pgTable("phone_otps", {
  id: text("id").primaryKey(),
  phone: text("phone"),
  otp: text("otp"),
  expiresAt: timestamp("expires_at"),
  used: boolean("used").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// =====================
// REFRESH TOKENS TABLE
// =====================
const refreshTokens = pgTable(
  "refresh_tokens",
  {
    id: text("id").primaryKey(),
    userId: text("user_id"),
    token: text("token"),
    createdAt: timestamp("created_at").defaultNow(),
    expiresAt: timestamp("expires_at"),
  },
  (table) => ({
    tokenUnique: uniqueIndex("refresh_tokens_token_unique").on(
      table.token
    ),
  })
);

// =====================
// EXPORTS
// =====================
module.exports = {
  UserRole,
  VerificationStatus,
  users,
  providers,
  properties,
  phoneOTP,
  refreshTokens,
};
