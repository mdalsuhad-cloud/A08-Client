
import dns from "node:dns";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const mongoUri = process.env.MONGODB_URI;
const authSecret = process.env.BETTER_AUTH_SECRET;
const authUrl = process.env.BETTER_AUTH_URL;

if (!mongoUri) {
  throw new Error("MONGODB_URI is missing.");
}

if (!authSecret) {
  throw new Error("BETTER_AUTH_SECRET is missing.");
}

if (!authUrl) {
  throw new Error("BETTER_AUTH_URL is missing.");
}

// MongoDB connection
const globalForMongo = globalThis;

const client =
  globalForMongo.mongoClient || new MongoClient(mongoUri);

if (!globalForMongo.mongoClient) {
  globalForMongo.mongoClient = client;
}

// Database
const database = client.db(
  process.env.DB_NAME || "togetherwe"
);

// Trusted Origins
const trustedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://192.168.0.110:3000",
  authUrl,
  process.env.CLIENT_URL,
  ...(process.env.TRUSTED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim()),
].filter(Boolean);

// Better Auth
export const auth = betterAuth({
  database: mongodbAdapter(database),

  secret: authSecret,
  baseURL: authUrl,

  trustedOrigins: [...new Set(trustedOrigins)],

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
});
