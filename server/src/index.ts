import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { envConfig } from "./config/env";
import apiRoutes from "./routes/api-routes";

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: envConfig.corsOrigin,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

// Rate limiting (100 requests per 15 minutes)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { error: "Too many requests from this IP, please try again later." }
});
app.use(limiter);

// Body parser middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Mount API routes at /api/v1
app.use("/api/v1", apiRoutes);

// Root route handler
app.get("/", (req: Request, res: Response) => {
  res.json({
    app: "RuralBiz AI Backend API Server",
    version: "1.0.0",
    docs: "/api/v1/health",
    status: "Active"
  });
});

// Global error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Unhandled Global Error:", err.stack);
  res.status(500).json({
    success: false,
    error: "Internal Server Error",
    message: process.env.NODE_ENV === "development" ? err.message : undefined
  });
});

// Start Server
const server = app.listen(envConfig.port, () => {
  console.log(`====================================================`);
  console.log(`🚀 RuralBiz AI Server listening on port ${envConfig.port}`);
  console.log(`🌍 Environment: ${envConfig.nodeEnv}`);
  console.log(`🤖 Gemini API Key configured: ${envConfig.geminiApiKey ? "YES" : "NO (Synthetic Fallback Active)"}`);
  console.log(`====================================================`);
});

export default app;
