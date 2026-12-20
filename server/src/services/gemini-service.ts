import { VertexAIService } from "./vertex-ai-service";

/**
 * Primary AI Service Gateway for RuralBiz AI
 * Delegates all generative AI requests (feasibility analysis, AI advisor Q&A, and business comparisons) 
 * strictly to Google Cloud Vertex AI (gemini-3.7-flash and gemini-3.6-flash).
 */
export class GeminiService {
  /**
   * Generates hyper-local feasibility analysis strictly via Google Cloud Vertex AI.
   */
  public static async analyzeBusiness(params: {
    village: string;
    block: string;
    district: string;
    state: string;
    businessCategory: string;
    subCategory?: string;
    marginCapital: number;
    projectCost: number;
    loanAmount: number;
    schemeName: string;
    interestRate: number;
    tenureYears: number;
    moratoriumMonths: number;
    monthlyEmi: number;
    language: string;
    userExperience?: string;
  }) {
    return VertexAIService.analyzeBusinessWithVertex(params);
  }

  /**
   * Generates AI Advisor Q&A answer strictly via Google Cloud Vertex AI.
   */
  public static async askAdvisor(question: string, context: any, language: string = "en"): Promise<string> {
    return VertexAIService.askAdvisorWithVertex(question, context, language);
  }

  /**
   * Compares 2 or 3 micro-enterprise options side-by-side strictly via Google Cloud Vertex AI.
   */
  public static async compareBusinesses(location: any, capital: number, businesses: string[]) {
    return VertexAIService.compareBusinessesWithVertex(location, capital, businesses);
  }
}
