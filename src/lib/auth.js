import dns from "node:dns";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

console.log("AUTH DNS SERVERS:", dns.getServers());

const mongoUri = process.env.MONGODB_URI;
const authSecret = process.env.BETTER_AUTH_SECRET;
const authUrl = process.env.BETTER_AUTH_URL;

if (!mongoUri) {
  throw new Error("MONGODB_URI is missing. Check a08-client/.env.local");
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
const database = client.db(process.env.DB_NAME || "togetherwe");

// Better Auth
export const auth = betterAuth({
  database: mongodbAdapter(database),

  secret: authSecret,
  baseURL: authUrl,

  trustedOrigins: [
    "http://localhost:3000",
    "http://192.168.0.110:3000",
    process.env.CLIENT_URL,
  ].filter(Boolean),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  socialProviders:
    process.env.GOOGLE_CLIENT_ID &&
    process.env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        }
      : {},
});
