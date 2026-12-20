import { AnalysisResponse, LocationInput } from "../types/analysis";

const API_BASE_URL = "/api/v1";

/**
 * Client service helper for dispatching HTTP requests to RuralBiz AI Backend API.
 */
export class ApiClient {
  /**
   * Dispatches complete business analysis request to backend API.
   */
  public static async analyzeBusiness(params: {
    location: LocationInput;
    businessCategory: string;
    subCategory?: string;
    marginCapital: number;
    language?: string;
    userExperience?: string;
  }): Promise<AnalysisResponse> {
    const res = await fetch(`${API_BASE_URL}/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params)
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || "Failed to generate business analysis.");
    }

    return res.json();
  }

  /**
   * Fast real-time financial calculation (< 5ms) for keystrokes & sliders.
   */
  public static async calculateFinancials(marginCapital: number) {
    const res = await fetch(`${API_BASE_URL}/financial/calculate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ marginCapital })
    });

    if (!res.ok) {
      throw new Error("Financial calculation failed.");
    }

    return res.json();
  }

  /**
   * Runs cash-flow stress test simulation.
   */
  public static async simulateStressTest(params: {
    loanAmount: number;
    monthlyEmi: number;
    baselineRevenue: number;
    baselineExpenses: number;
    revenueDropPercent: number;
    expenseIncreasePercent: number;
  }) {
    const res = await fetch(`${API_BASE_URL}/simulate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params)
    });

    if (!res.ok) {
      throw new Error("Stress simulation failed.");
    }

    return res.json();
  }

  /**
   * Dispatches follow-up question to AI Business Advisor.
   */
  public static async askAdvisor(question: string, context: any, language: string = "en") {
    const res = await fetch(`${API_BASE_URL}/advisor`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, context, language })
    });

    if (!res.ok) {
      throw new Error("Advisor Q&A request failed.");
    }

    return res.json();
  }

  /**
   * Dispatches side-by-side business comparison request.
   */
  public static async compareBusinesses(location: LocationInput, marginCapital: number, businesses: string[]) {
    const res = await fetch(`${API_BASE_URL}/compare`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ location, marginCapital, businesses })
    });

    if (!res.ok) {
      throw new Error("Business comparison failed.");
    }

    return res.json();
  }

  /**
   * Fetches official districts for a given State via backend Vertex AI endpoint.
   */
  public static async fetchDistricts(state: string): Promise<string[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/locations/districts?state=${encodeURIComponent(state)}`);
      if (!res.ok) return [];
      const data = await res.json();
      return data.districts || [];
    } catch (e) {
      return [];
    }
  }

  /**
   * Fetches official sub-districts / talukas for a given State and District via backend Vertex AI endpoint.
   */
  public static async fetchTalukas(state: string, district: string): Promise<string[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/locations/talukas?state=${encodeURIComponent(state)}&district=${encodeURIComponent(district)}`);
      if (!res.ok) return [];
      const data = await res.json();
      return data.talukas || [];
    } catch (e) {
      return [];
    }
  }
}
