/**
 * JSON Schema specification for Gemini Structured Output Generation
 */

export const GEMINI_RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    viabilityScore: { type: "INTEGER", description: "Feasibility score from 0 to 100" },
    confidenceLevel: { type: "STRING", enum: ["High", "Medium", "Low"] },
    riskLevel: { type: "STRING", enum: ["Low", "Low-Medium", "Medium", "High"] },
    executiveSummary: { type: "STRING", description: "Summary text tailored to the rural context" },
    marketReach: {
      type: "OBJECT",
      properties: {
        radiusKm: { type: "STRING" },
        estimatedPopulation: { type: "STRING" },
        targetSegments: { type: "ARRAY", items: { type: "STRING" } },
        distributionChannels: { type: "ARRAY", items: { type: "STRING" } }
      },
      required: ["radiusKm", "targetSegments", "distributionChannels"]
    },
    opportunities: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          title: { type: "STRING" },
          impact: { type: "STRING", enum: ["High", "Medium", "Low"] },
          description: { type: "STRING" }
        },
        required: ["title", "impact", "description"]
      }
    },
    competitors: {
      type: "OBJECT",
      properties: {
        densityRating: { type: "STRING", enum: ["Low", "Moderate", "High"] },
        identifiedCount: { type: "INTEGER" },
        nearbyBusinesses: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              name: { type: "STRING" },
              distance: { type: "STRING" },
              type: { type: "STRING" },
              threatLevel: { type: "STRING", enum: ["Low", "Medium", "High"] }
            },
            required: ["name", "distance", "type", "threatLevel"]
          }
        }
      },
      required: ["densityRating", "identifiedCount", "nearbyBusinesses"]
    },
    swot: {
      type: "OBJECT",
      properties: {
        strengths: { type: "ARRAY", items: { type: "STRING" } },
        weaknesses: { type: "ARRAY", items: { type: "STRING" } },
        opportunities: { type: "ARRAY", items: { type: "STRING" } },
        threats: { type: "ARRAY", items: { type: "STRING" } }
      },
      required: ["strengths", "weaknesses", "opportunities", "threats"]
    },
    pricing: {
      type: "OBJECT",
      properties: {
        suggestedPriceRange: { type: "STRING" },
        recommendedStartingPrice: { type: "STRING" },
        basis: { type: "STRING" }
      },
      required: ["suggestedPriceRange", "recommendedStartingPrice", "basis"]
    },
    "risks": {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          riskCategory: { type: "STRING" },
          severity: { type: "STRING", enum: ["Low", "Medium", "High"] },
          mitigation: { type: "STRING" }
        },
        required: ["riskCategory", "severity", "mitigation"]
      }
    },
    "actionPlan": {
      type: "OBJECT",
      properties: {
        "phase1": {
          type: "OBJECT",
          properties: {
            days: { type: "STRING" },
            tasks: { type: "ARRAY", items: { type: "STRING" } }
          }
        },
        "phase2": {
          type: "OBJECT",
          properties: {
            days: { type: "STRING" },
            tasks: { type: "ARRAY", items: { type: "STRING" } }
          }
        },
        "phase3": {
          type: "OBJECT",
          properties: {
            days: { type: "STRING" },
            tasks: { type: "ARRAY", items: { type: "STRING" } }
          }
        }
      },
      required: ["phase1", "phase2", "phase3"]
    }
  },
  required: [
    "viabilityScore",
    "confidenceLevel",
    "riskLevel",
    "executiveSummary",
    "marketReach",
    "opportunities",
    "competitors",
    "swot",
    "pricing",
    "risks",
    "actionPlan"
  ]
};
