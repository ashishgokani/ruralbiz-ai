import { Request, Response } from "express";
import { VertexAIService } from "../services/vertex-ai-service";

// In-memory cache for state districts and talukas
const locationCache: Record<string, any> = {};

/**
 * Controller for dynamic All-India administrative location queries.
 * Uses Google Cloud Vertex AI (gemini-3.7-flash) to fetch complete, official districts, talukas, and towns.
 */
export class LocationController {
  /**
   * Fetches official districts for a given State.
   */
  public static async getDistricts(req: Request, res: Response): Promise<void> {
    try {
      const state = (req.query.state as string || "").trim();
      if (!state) {
        res.status(400).json({ error: "State parameter is required." });
        return;
      }

      const cacheKey = `districts_${state.toLowerCase()}`;
      if (locationCache[cacheKey]) {
        res.status(200).json({ success: true, state, districts: locationCache[cacheKey] });
        return;
      }

      // Use Vertex AI gemini-3.7-flash to retrieve exhaustive official districts
      const prompt = `List ALL official administrative districts for the state/UT '${state}' in India. Return strictly a JSON array of strings containing district names (e.g. ["District 1", "District 2"]). Do NOT include markdown code blocks.`;

      // Call Vertex AI Advisor endpoint helper for prompt querying
      const responseText = await VertexAIService.askAdvisorWithVertex(prompt, {}, "en");
      
      let districts: string[] = [];
      try {
        const cleanJson = responseText.replace(/```json|```/g, "").trim();
        const parsed = JSON.parse(cleanJson);
        if (Array.isArray(parsed)) {
          districts = parsed;
        } else if (parsed.districts && Array.isArray(parsed.districts)) {
          districts = parsed.districts;
        }
      } catch (e) {
        console.warn("Could not parse districts JSON from Vertex AI response:", responseText);
      }

      if (districts.length > 0) {
        locationCache[cacheKey] = districts;
        res.status(200).json({ success: true, state, districts });
        return;
      }

      res.status(200).json({ success: true, state, districts: [] });
    } catch (err: any) {
      console.error("Location Controller getDistricts Error:", err);
      res.status(500).json({ error: "Failed to fetch districts." });
    }
  }

  /**
   * Fetches official sub-districts / talukas / blocks for a given District & State.
   */
  public static async getTalukas(req: Request, res: Response): Promise<void> {
    try {
      const state = (req.query.state as string || "").trim();
      const district = (req.query.district as string || "").trim();

      if (!state || !district) {
        res.status(400).json({ error: "State and District parameters are required." });
        return;
      }

      const cacheKey = `talukas_${state.toLowerCase()}_${district.toLowerCase()}`;
      if (locationCache[cacheKey]) {
        res.status(200).json({ success: true, state, district, talukas: locationCache[cacheKey] });
        return;
      }

      const prompt = `List ALL official sub-districts, talukas, and blocks for district '${district}' in state '${state}', India. Return strictly a JSON array of strings containing taluka/block names (e.g. ["Taluka 1", "Taluka 2"]). Do NOT include markdown code blocks.`;

      const responseText = await VertexAIService.askAdvisorWithVertex(prompt, {}, "en");

      let talukas: string[] = [];
      try {
        const cleanJson = responseText.replace(/```json|```/g, "").trim();
        const parsed = JSON.parse(cleanJson);
        if (Array.isArray(parsed)) {
          talukas = parsed;
        } else if (parsed.talukas && Array.isArray(parsed.talukas)) {
          talukas = parsed.talukas;
        }
      } catch (e) {
        console.warn("Could not parse talukas JSON from Vertex AI response:", responseText);
      }

      if (talukas.length > 0) {
        locationCache[cacheKey] = talukas;
        res.status(200).json({ success: true, state, district, talukas });
        return;
      }

      res.status(200).json({ success: true, state, district, talukas: [] });
    } catch (err: any) {
      console.error("Location Controller getTalukas Error:", err);
      res.status(500).json({ error: "Failed to fetch talukas." });
    }
  }
}
