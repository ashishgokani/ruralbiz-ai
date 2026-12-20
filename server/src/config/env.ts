import dotenv from "dotenv";
import path from "path";

// Load environment variables from .env file
dotenv.config({ path: path.join(__dirname, "../../.env") });

/**
 * Environment configuration object for RuralBiz AI Server.
 * Encapsulates port, Vertex AI / Gemini credentials, GCP project parameters, CORS settings, and feature flags.
 */
export const envConfig = {
  port: parseInt(process.env.PORT || "5000", 10),
  nodeEnv: process.env.NODE_ENV || "development",
  geminiApiKey: process.env.GEMINI_API_KEY_PAID || process.env.GEMINI_API_KEY || "",
  geminiModel: process.env.GEMINI_MODEL || "gemini-1.5-flash",
  googleCloudProject: process.env.GOOGLE_CLOUD_PROJECT || "freshment-498511",
  googleCloudLocation: process.env.GOOGLE_CLOUD_LOCATION || "us-central1",
  googleApplicationCredentials: process.env.GOOGLE_APPLICATION_CREDENTIALS || "./gcp-credentials.json",
  enableFallbackMock: process.env.ENABLE_FALLBACK_MOCK === "true",
  corsOrigin: process.env.CORS_ORIGIN || "*"
};
