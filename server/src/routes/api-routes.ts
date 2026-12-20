import { Router } from "express";
import { AnalysisController } from "../controllers/analysis-controller";
import { LocationController } from "../controllers/location-controller";

const router = Router();

/**
 * Health check endpoint
 */
router.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", service: "RuralBiz AI Backend Engine", timestamp: new Date().toISOString() });
});

/**
 * Dynamic All-India Location Query Endpoints
 */
router.get("/locations/districts", LocationController.getDistricts);
router.get("/locations/talukas", LocationController.getTalukas);

/**
 * Primary feasibility analysis endpoint
 * Combines Deterministic Financial Engine and Gemini Grounded AI Service
 */
router.post("/analyze", AnalysisController.analyze);

/**
 * Real-time fast margin calculation endpoint (< 5ms)
 */
router.post("/financial/calculate", AnalysisController.calculateFinancials);

/**
 * What-If Cash Flow Stress Test Simulator endpoint
 */
router.post("/simulate", AnalysisController.simulateStressTestController);

/**
 * Multilingual AI Advisor Q&A endpoint
 */
router.post("/advisor", AnalysisController.askAdvisorController);

/**
 * Micro-enterprise comparison endpoint
 */
router.post("/compare", AnalysisController.compareBusinessesController);

export default router;
