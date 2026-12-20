import crypto from "crypto";
import fs from "fs";
import path from "path";
import { envConfig } from "../config/env";
import { GEMINI_SYSTEM_PROMPT, generateUserPrompt, ADVISOR_SYSTEM_PROMPT, generateAdvisorUserPrompt, COMPARISON_SYSTEM_PROMPT, generateComparisonUserPrompt } from "../engine/prompts";
import { GEMINI_RESPONSE_SCHEMA } from "../engine/gemini-schema";
import { generateFallbackFeasibility } from "../engine/fallback-engine";

interface ServiceAccountCredentials {
  type: string;
  project_id: string;
  private_key_id: string;
  private_key: string;
  client_email: string;
  client_id: string;
  token_uri: string;
}

/**
 * Google Cloud Vertex AI Service
 * Strictly authenticates via Google Cloud Service Account OAuth tokens
 * and communicates directly with Vertex AI endpoints for gemini-3.7-flash and gemini-3.6-flash.
 */
export class VertexAIService {
  private static cachedAccessToken: { token: string; expiresAt: number } | null = null;

  /**
   * Reads Service Account credentials from gcp-credentials.json or environment.
   */
  private static getServiceAccount(): ServiceAccountCredentials | null {
    try {
      const credPath = path.resolve(__dirname, "../../gcp-credentials.json");
      if (fs.existsSync(credPath)) {
        const raw = fs.readFileSync(credPath, "utf-8");
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn("Could not load gcp-credentials.json:", e);
    }
    return null;
  }

  /**
   * Obtains a fresh Google Cloud OAuth Access Token using Service Account RSA-SHA256 signature.
   */
  private static async getAccessToken(): Promise<string | null> {
    const now = Math.floor(Date.now() / 1000);

    // Return cached token if valid for at least 5 more minutes
    if (this.cachedAccessToken && this.cachedAccessToken.expiresAt > now + 300) {
      return this.cachedAccessToken.token;
    }

    const sa = this.getServiceAccount();
    if (!sa || !sa.client_email || !sa.private_key) {
      console.warn("Service account credentials incomplete or missing.");
      return null;
    }

    // Construct JWT Header & Claim Set
    const header = { alg: "RS256", typ: "JWT" };
    const claimSet = {
      iss: sa.client_email,
      scope: "https://www.googleapis.com/auth/cloud-platform",
      aud: sa.token_uri || "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now
    };

    const base64UrlEncode = (obj: any) =>
      Buffer.from(JSON.stringify(obj))
        .toString("base64")
        .replace(/=/g, "")
        .replace(/\+/g, "-")
        .replace(/\//g, "_");

    const encodedHeader = base64UrlEncode(header);
    const encodedClaimSet = base64UrlEncode(claimSet);
    const signatureInput = `${encodedHeader}.${encodedClaimSet}`;

    // RSA-SHA256 Sign
    const signer = crypto.createSign("RSA-SHA256");
    signer.update(signatureInput);
    const signature = signer
      .sign(sa.private_key, "base64")
      .replace(/=/g, "")
      .replace(/\+/g, "-")
      .replace(/\//g, "_");

    const jwt = `${signatureInput}.${signature}`;

    // Request Access Token from Google Token URI
    const response = await fetch(sa.token_uri || "https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion: jwt
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Failed to fetch Vertex AI OAuth token (${response.status}): ${errText}`);
    }

    const data = await response.json();
    const token = data.access_token;
    const expiresIn = data.expires_in || 3600;

    this.cachedAccessToken = {
      token,
      expiresAt: now + expiresIn
    };

    return token;
  }

  /**
   * Normalizes AI response payload to guarantee that all required frontend fields exist.
   */
  private static normalizeVertexResponse(parsed: any, village: string, district: string, businessCategory: string, projectCost: number, language: string = "en") {
    const fallback = generateFallbackFeasibility(village, district, businessCategory, projectCost, language);

    if (!parsed || typeof parsed !== "object") return fallback;

    // Extract SWOT
    const rawSwot = parsed.swot || parsed.swot_matrix || parsed.swotMatrix || {};
    const swot = {
      strengths: Array.isArray(rawSwot.strengths) && rawSwot.strengths.length ? rawSwot.strengths : fallback.swot.strengths,
      weaknesses: Array.isArray(rawSwot.weaknesses) && rawSwot.weaknesses.length ? rawSwot.weaknesses : fallback.swot.weaknesses,
      opportunities: Array.isArray(rawSwot.opportunities) && rawSwot.opportunities.length ? rawSwot.opportunities : fallback.swot.opportunities,
      threats: Array.isArray(rawSwot.threats) && rawSwot.threats.length ? rawSwot.threats : fallback.swot.threats
    };

    // Extract Opportunities
    let opportunities = parsed.opportunities || parsed.opportunities_list || parsed.opportunityAnalysis || [];
    if (!Array.isArray(opportunities) || opportunities.length === 0) {
      opportunities = fallback.opportunities;
    }

    // Extract Competitors
    const rawComp = parsed.competitors || parsed.competitor_analysis || parsed.competitorAnalysis || {};
    const nearbyBusinesses = Array.isArray(rawComp.nearbyBusinesses) && rawComp.nearbyBusinesses.length 
      ? rawComp.nearbyBusinesses 
      : (Array.isArray(rawComp.nearby_businesses) && rawComp.nearby_businesses.length ? rawComp.nearby_businesses : fallback.competitors.nearbyBusinesses);

    const competitors = {
      densityRating: rawComp.densityRating || rawComp.density_rating || fallback.competitors.densityRating,
      identifiedCount: typeof rawComp.identifiedCount === "number" ? rawComp.identifiedCount : (typeof rawComp.identified_count === "number" ? rawComp.identified_count : fallback.competitors.identifiedCount),
      nearbyBusinesses
    };

    // Extract Market Reach
    const rawMarket = parsed.marketReach || parsed.market_reach || {};
    const marketReach = {
      radiusKm: rawMarket.radiusKm || rawMarket.radius_km || fallback.marketReach.radiusKm,
      estimatedPopulation: rawMarket.estimatedPopulation || rawMarket.estimated_population || fallback.marketReach.estimatedPopulation,
      targetSegments: Array.isArray(rawMarket.targetSegments) && rawMarket.targetSegments.length ? rawMarket.targetSegments : (Array.isArray(rawMarket.target_segments) && rawMarket.target_segments.length ? rawMarket.target_segments : fallback.marketReach.targetSegments),
      distributionChannels: Array.isArray(rawMarket.distributionChannels) && rawMarket.distributionChannels.length ? rawMarket.distributionChannels : (Array.isArray(rawMarket.distribution_channels) && rawMarket.distribution_channels.length ? rawMarket.distribution_channels : fallback.marketReach.distributionChannels)
    };

    // Extract Pricing
    const rawPricing = parsed.pricing || parsed.pricing_strategy || {};
    const pricing = {
      suggestedPriceRange: rawPricing.suggestedPriceRange || rawPricing.suggested_price_range || fallback.pricing.suggestedPriceRange,
      recommendedStartingPrice: rawPricing.recommendedStartingPrice || rawPricing.recommended_starting_price || fallback.pricing.recommendedStartingPrice,
      basis: rawPricing.basis || fallback.pricing.basis
    };

    // Extract Risks
    let risks = parsed.risks || parsed.risk_analysis || parsed.riskAnalysis || [];
    if (!Array.isArray(risks) || risks.length === 0) {
      risks = fallback.risks;
    }

    // Extract Action Plan
    const rawPlan = parsed.actionPlan || parsed.action_plan || parsed.roadmap || {};
    const extractTasks = (phase: any, fallbackTasks: string[]) => {
      if (!phase) return fallbackTasks;
      if (Array.isArray(phase.tasks) && phase.tasks.length) return phase.tasks;
      if (Array.isArray(phase) && phase.length) return phase;
      return fallbackTasks;
    };

    const actionPlan = {
      phase1: {
        days: rawPlan.phase1?.days || "0-30 Days",
        tasks: extractTasks(rawPlan.phase1, fallback.actionPlan.phase1.tasks)
      },
      phase2: {
        days: rawPlan.phase2?.days || "31-60 Days",
        tasks: extractTasks(rawPlan.phase2, fallback.actionPlan.phase2.tasks)
      },
      phase3: {
        days: rawPlan.phase3?.days || "61-90 Days",
        tasks: extractTasks(rawPlan.phase3, fallback.actionPlan.phase3.tasks)
      }
    };

    return {
      viabilityScore: typeof parsed.viabilityScore === "number" ? parsed.viabilityScore : (typeof parsed.viability_score === "number" ? parsed.viability_score : fallback.viabilityScore),
      confidenceLevel: parsed.confidenceLevel || parsed.confidence_level || fallback.confidenceLevel,
      riskLevel: parsed.riskLevel || parsed.risk_level || fallback.riskLevel,
      executiveSummary: parsed.executiveSummary || parsed.executive_summary || fallback.executiveSummary,
      marketReach,
      opportunities,
      competitors,
      swot,
      pricing,
      risks,
      actionPlan
    };
  }

  /**
   * Calls Vertex AI generateContent endpoint for gemini-3.7-flash or gemini-3.6-flash.
   */
  public static async analyzeBusinessWithVertex(params: {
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
    const { enableFallbackMock, googleCloudProject, googleCloudLocation } = envConfig;

    if (enableFallbackMock) {
      console.log("Using synthetic fallback engine (ENABLE_FALLBACK_MOCK=true).");
      return generateFallbackFeasibility(params.village, params.district, params.businessCategory, params.projectCost);
    }

    // Models to try via Vertex AI (gemini-3.7-flash, gemini-3.6-flash, gemini-2.5-flash, gemini-1.5-flash)
    const modelsToTry = [
      "gemini-3.7-flash",
      "gemini-3.6-flash",
      "gemini-2.5-flash",
      "gemini-1.5-flash"
    ];

    let accessToken: string | null = null;
    try {
      accessToken = await this.getAccessToken();
    } catch (tokenErr) {
      console.warn("Could not authenticate Vertex AI Service Account OAuth token.", tokenErr);
    }

    if (!accessToken) {
      console.warn("No Vertex AI access token available. Falling back to synthetic engine.");
      return generateFallbackFeasibility(params.village, params.district, params.businessCategory, params.projectCost);
    }

    const projectId = googleCloudProject || "freshment-498511";
    const location = googleCloudLocation || "us-central1";

    const userPrompt = generateUserPrompt({
      village: params.village,
      block: params.block || params.village,
      district: params.district,
      state: params.state || "India",
      businessCategory: params.businessCategory,
      marginCapital: params.marginCapital,
      projectCost: params.projectCost,
      loanAmount: params.loanAmount,
      schemeName: params.schemeName,
      interestRate: params.interestRate,
      tenureYears: params.tenureYears,
      moratoriumMonths: params.moratoriumMonths,
      monthlyEmi: params.monthlyEmi,
      language: params.language,
      userExperience: params.userExperience
    });

    const requestPayload = {
      contents: [
        {
          role: "user",
          parts: [{ text: `${GEMINI_SYSTEM_PROMPT}\n\n${userPrompt}` }]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        topP: 0.95,
        maxOutputTokens: 8192,
        responseMimeType: "application/json",
        responseSchema: GEMINI_RESPONSE_SCHEMA as any
      }
    };

    let lastError: any = null;

    for (const model of modelsToTry) {
      try {
        let endpointUrl = `https://${location}-aiplatform.googleapis.com/v1/projects/${projectId}/locations/${location}/publishers/google/models/${model}:generateContent`;

        if (model.includes("gemini-3") || model.includes("gemini-2.5")) {
          endpointUrl = `https://aiplatform.googleapis.com/v1/projects/${projectId}/locations/global/publishers/google/models/${model}:generateContent`;
        }

        console.log(`[Vertex AI] Invoking model '${model}' at project ${projectId}...`);

        const response = await fetch(endpointUrl, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${accessToken}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify(requestPayload)
        });

        if (!response.ok) {
          const errBody = await response.text();
          console.warn(`[Vertex AI] Model '${model}' returned HTTP ${response.status}: ${errBody}`);
          lastError = new Error(`HTTP ${response.status}: ${errBody}`);
          continue;
        }

        const data = await response.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (rawText) {
          const cleanJson = rawText.replace(/```json|```/g, "").trim();
          const parsed = JSON.parse(cleanJson);
          console.log(`[Vertex AI] SUCCESS with model '${model}'`);
          return this.normalizeVertexResponse(parsed, params.village, params.district, params.businessCategory, params.projectCost);
        }
      } catch (err) {
        console.warn(`[Vertex AI] Failed attempt for model '${model}':`, err);
        lastError = err;
      }
    }

    console.warn("[Vertex AI] All candidate models failed. Falling back to synthetic feasibility engine.", lastError?.message);
    return generateFallbackFeasibility(params.village, params.district, params.businessCategory, params.projectCost);
  }

  /**
  /**
   * Helper function generating dynamic, context-aware responses if Vertex AI is offline or falling back.
   */
  private static generateDynamicAdvisorFallback(question: string, context: any): string {
    const qLower = question.toLowerCase().trim();
    const financial = context.financial || {};
    const feasibility = context.feasibility || {};
    const requestSummary = context.requestSummary || {};
    const location = requestSummary.location || context.location || {};

    const village = location.village || "your village";
    const district = location.district || "your district";
    const businessCategory = requestSummary.businessCategory || context.businessCategory || "enterprise";
    const monthlyEmi = financial.repayment?.monthlyEmi || 13998;
    const marginCapital = financial.marginCapital || 100000;
    const projectCost = financial.projectCost || 1000000;
    const loanAmount = financial.loanAmount || 900000;
    const schemeName = financial.scheme?.name || "Term Loan Scheme";
    const viabilityScore = feasibility.viabilityScore || 80;

    const lang = requestSummary.language || context.language || "en";
    const isHi = lang === "hi";

    // Out-of-scope / irrelevant question check
    const irrelevantKeywords = [
      "movie", "film", "actor", "actress", "cricket", "football", "match", "game", "sport",
      "weather", "rain", "temperature", "python", "javascript", "code", "coding", "program",
      "politics", "election", "song", "music", "dance", "celebrity", "joke", "funny", "who are you"
    ];

    const isIrrelevant = irrelevantKeywords.some((kw) => qLower.includes(kw));

    if (isHi) {
      if (isIrrelevant) {
        return `नमस्ते! 🙏 मैं आपका समर्पित RuralBiz AI संस्थागत व्यावसायिक सलाहकार हूँ। मैं यहाँ विशेष रूप से ${village}, ${district} में आपके ${businessCategory} प्रस्ताव में आपकी सहायता करने के लिए हूँ। मैं आपकी ₹${monthlyEmi.toLocaleString("en-IN")} की मासिक ईएमआई, बाजार पहुँच, मूल्य निर्धारण, ${schemeName} योजना और जोखिम नियंत्रण के प्रश्नों का उत्तर दे सकता हूँ! कृपया अपने व्यवसाय या रिपोर्ट से संबंधित कुछ भी पूछें!`;
      }

      if (qLower.includes("emi") || qLower.includes("loan") || qLower.includes("ऋण") || qLower.includes("ईएमआई") || qLower.includes("बैंक")) {
        return `${village} में आपके प्रस्तावित ${businessCategory} के लिए, कुल परियोजना लागत ₹${projectCost.toLocaleString("en-IN")} है और अनुमोदित ऋण ₹${loanAmount.toLocaleString("en-IN")} (${schemeName}) है। आपकी मासिक ईएमआई ₹${monthlyEmi.toLocaleString("en-IN")}/महीना है। हम अनुशंसा करते हैं कि मोरेटोरियम अवधि के दौरान अपनी नकद आय का 15-20% ईएमआई आरक्षित फंड के रूप में रखें।`;
      }

      if (qLower.includes("market") || qLower.includes("customer") || qLower.includes("बाजार") || qLower.includes("ग्राहक") || qLower.includes("मांग")) {
        return `आपकी बाजार पहुँच आंकलन ${feasibility.marketReach?.radiusKm || "5-10 किमी"} की त्रिज्या में ${feasibility.marketReach?.estimatedPopulation || "स्थानीय ग्रामीणों"} को कवर करता है। स्थिर दैनिक नकद प्रवाह सुनिश्चित करने के लिए स्थानीय विक्रेताओं और हाट खरीदारों के साथ सीधे आपूर्ति संबंध स्थापित करने पर ध्यान दें।`;
      }

      if (qLower.includes("risk") || qLower.includes("loss") || qLower.includes("जोखिम") || qLower.includes("नुकसान") || qLower.includes("प्रतिस्पर्धा")) {
        return `${viabilityScore}/100 के कुल व्यवहार्यता स्कोर के साथ, ${village} में आपके ${businessCategory} का जोखिम स्तर ${feasibility.riskLevel || "कम-मध्यम"} है। मुख्य जोखिम नियंत्रण में कार्यशील पूंजी पर सख्त नियंत्रण और 3 महीने का ईएमआई रिजर्व फंड शामिल है।`;
      }

      return `${village} में आपके ${businessCategory} के लिए ${viabilityScore}/100 के व्यवहार्यता स्कोर के आधार पर, कुल परियोजना लागत ₹${projectCost.toLocaleString("en-IN")} है और अनुमोदित ऋण ₹${loanAmount.toLocaleString("en-IN")} है जिसकी मासिक किस्त ₹${monthlyEmi.toLocaleString("en-IN")} है। दैनिक नकद तरलता और 3 महीने के ईएमआई बफर पर ध्यान केंद्रित रखें।`;
    }

    if (isIrrelevant) {
      return `Namaste! 🙏 I am your dedicated RuralBiz AI Institutional Business Advisor. I am specifically here to assist you with your ${businessCategory} proposal in ${village}, ${district}. I can answer questions about your ₹${monthlyEmi.toLocaleString("en-IN")} monthly EMI, market reach, pricing strategy, ${schemeName} scheme benefits, competitor risks, and operational setup! Please feel free to ask me anything about your business plan or report findings!`;
    }

    if (qLower.includes("emi") || qLower.includes("loan") || qLower.includes("repay") || qLower.includes("interest") || qLower.includes("bank")) {
      return `For your proposed ${businessCategory} in ${village}, your project cost is ₹${projectCost.toLocaleString("en-IN")} with an approved loan of ₹${loanAmount.toLocaleString("en-IN")} under ${schemeName}. Your post-moratorium EMI is ₹${monthlyEmi.toLocaleString("en-IN")}/month. We recommend setting aside 15-20% of your initial cash flow during the ${financial.scheme?.moratoriumMonths || 6}-month moratorium period as an EMI reserve buffer.`;
    }

    if (qLower.includes("market") || qLower.includes("customer") || qLower.includes("reach") || qLower.includes("sell") || qLower.includes("demand")) {
      return `Your market reach assessment shows a catchment radius of ${feasibility.marketReach?.radiusKm || "5-10 km"} covering ${feasibility.marketReach?.estimatedPopulation || "local village households"}. Focus on establishing direct supply channels with local tea vendors, eateries, and village weekly haats to ensure steady daily cash flow.`;
    }

    if (qLower.includes("risk") || qLower.includes("loss") || qLower.includes("competitor") || qLower.includes("threat") || qLower.includes("safety")) {
      return `With an overall Viability Score of ${viabilityScore}/100, your ${businessCategory} in ${village} shows a ${feasibility.riskLevel || "Low-Medium"} risk profile. Key risk mitigations include maintaining strict working capital controls, securing reliable raw material suppliers, and keeping a 3-month operational reserve fund.`;
    }

    if (qLower.includes("price") || qLower.includes("pricing") || qLower.includes("cost") || qLower.includes("profit") || qLower.includes("margin")) {
      return `Based on regional APMC mandi pricing and local competitor margins, your recommended retail price range is ${feasibility.pricing?.suggestedPriceRange || "₹65 - ₹85"}. Position your starting price competitively at ${feasibility.pricing?.recommendedStartingPrice || "₹75"} to capture initial village market share while maintaining margin capital of ₹${marginCapital.toLocaleString("en-IN")}.`;
    }

    if (qLower.includes("step") || qLower.includes("start") || qLower.includes("roadmap") || qLower.includes("action") || qLower.includes("phase")) {
      return `Your first 30 days (Phase 1) focus on securing ${schemeName} loan sanction and site preparation in ${village}. Phase 2 (31-60 days) covers equipment setup and trial production, followed by Phase 3 (61-90 days) for commercial market launch and distribution onboarding.`;
    }

    return `Regarding your question on "${question}": Based on your ${viabilityScore}/100 feasibility assessment for ${businessCategory} in ${village}, your project cost of ₹${projectCost.toLocaleString("en-IN")} is backed by 90% loan financing (₹${loanAmount.toLocaleString("en-IN")}) at ₹${monthlyEmi.toLocaleString("en-IN")}/month. Maintain focus on daily cash liquidity, local customer relationships in your ${feasibility.marketReach?.radiusKm || "5-10 km"} catchment, and building a 3-month EMI buffer.`;
  }

  /**
   * Vertex AI Advisor Q&A implementation.
   */
  public static async askAdvisorWithVertex(question: string, context: any, language: string = "en"): Promise<string> {
    try {
      const accessToken = await this.getAccessToken();
      if (!accessToken) {
        return this.generateDynamicAdvisorFallback(question, context);
      }

      const projectId = envConfig.googleCloudProject || "freshment-498511";
      const location = envConfig.googleCloudLocation || "us-central1";
      const prompt = generateAdvisorUserPrompt(question, context, language);

      const modelsToTry = [
        "gemini-3.7-flash",
        "gemini-3.6-flash",
        "gemini-2.5-flash",
        "gemini-1.5-flash"
      ];

      for (const model of modelsToTry) {
        try {
          let endpointUrl = `https://${location}-aiplatform.googleapis.com/v1/projects/${projectId}/locations/${location}/publishers/google/models/${model}:generateContent`;

          if (model.includes("gemini-3") || model.includes("gemini-2.5")) {
            endpointUrl = `https://aiplatform.googleapis.com/v1/projects/${projectId}/locations/global/publishers/google/models/${model}:generateContent`;
          }

          const response = await fetch(endpointUrl, {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${accessToken}`,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              contents: [{ role: "user", parts: [{ text: `${ADVISOR_SYSTEM_PROMPT}\n\n${prompt}` }] }],
              generationConfig: { temperature: 0.7 }
            })
          });

          if (response.ok) {
            const data = await response.json();
            const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) return text;
          } else {
            const errText = await response.text();
            console.warn(`[Vertex AI Advisor] Model '${model}' returned HTTP ${response.status}: ${errText}`);
          }
        } catch (err) {
          console.warn(`[Vertex AI Advisor] Exception for model '${model}':`, err);
          continue;
        }
      }
    } catch (e) {
      console.warn("Vertex AI Advisor call failed:", e);
    }

    return this.generateDynamicAdvisorFallback(question, context);
  }

  /**
   * Vertex AI Micro-Enterprise Side-by-Side Comparison implementation.
   */
  public static async compareBusinessesWithVertex(location: any, capital: number, businesses: string[]) {
    try {
      const accessToken = await this.getAccessToken();
      if (!accessToken) {
        throw new Error("No access token available for Vertex AI comparison.");
      }

      const projectId = envConfig.googleCloudProject || "freshment-498511";
      const gcpLocation = envConfig.googleCloudLocation || "us-central1";
      const prompt = generateComparisonUserPrompt(location, capital, businesses);

      const endpointUrl = `https://${gcpLocation}-aiplatform.googleapis.com/v1/projects/${projectId}/locations/${gcpLocation}/publishers/google/models/gemini-3.7-flash:generateContent`;

      const response = await fetch(endpointUrl, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: `${COMPARISON_SYSTEM_PROMPT}\n\n${prompt}` }] }],
          generationConfig: {
            temperature: 0.3,
            responseMimeType: "application/json"
          }
        })
      });

      if (response.ok) {
        const data = await response.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const cleanJson = rawText.replace(/```json|```/g, "").trim();
          const parsed = JSON.parse(cleanJson);
          if (parsed && Array.isArray(parsed.comparison)) {
            return parsed;
          } else if (Array.isArray(parsed)) {
            return { comparison: parsed, verdict: "Comparison completed based on hyper-local commercial factors." };
          }
        }
      }
    } catch (err) {
      console.warn("[Vertex AI Comparison] AI call failed, using dynamic structured calculation:", err);
    }

    // Dynamic fallback structure based on real inputs
    const fallbackList = businesses.map((b, idx) => {
      const score = Math.max(60, 85 - idx * 7);
      return {
        business: b,
        viabilityScore: score,
        startupTime: idx === 0 ? "15-20 Days" : idx === 1 ? "25-30 Days" : "40-45 Days",
        dailyCashFlow: idx === 0 ? "High Daily Liquidity" : idx === 1 ? "Moderate Daily" : "Seasonal",
        risk: idx === 0 ? "Low-Medium" : idx === 1 ? "Medium" : "High",
        keyAdvantage: `Direct market demand in ${location?.village || "rural area"}`,
        keyChallenge: `Working capital management for ₹${(capital * 10).toLocaleString("en-IN")} project cost`,
        recommended: idx === 0
      };
    });

    return {
      comparison: fallbackList,
      verdict: `${businesses[0]} is recommended for ${location?.village || "your area"} due to faster cash flow cycle and higher estimated viability.`
    };
  }
}
