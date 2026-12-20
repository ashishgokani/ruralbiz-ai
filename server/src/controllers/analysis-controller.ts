import { Request, Response } from "express";
import { selectScheme, generateAmortizationSchedule, calculateWorkingCapitalAllocation, simulateStressTest } from "../engine/financial-engine";
import { GeminiService } from "../services/gemini-service";

/**
 * Controller handling API request routing and input validation for RuralBiz AI.
 */
export class AnalysisController {
  /**
   * POST /api/v1/analyze
   * Primary endpoint combining Financial Engine and Gemini AI Grounded Service.
   */
  public static async analyze(req: Request, res: Response) {
    try {
      const { location, businessCategory, subCategory, marginCapital, language = "en", userExperience } = req.body;

      // 1. Input Validation
      if (!location?.village || !location?.district || !marginCapital || marginCapital < 10000) {
        return res.status(400).json({
          success: false,
          error: "Validation Error: Village, district, and margin capital (min ₹10,000) are required."
        });
      }

      // 2. Deterministic Financial Computation
      const projectCost = marginCapital * 10;
      const scheme = selectScheme(projectCost);
      const rawLoan = projectCost * 0.90;
      const loanAmount = Math.min(rawLoan, scheme.maxLoanLimit);

      const amortization = generateAmortizationSchedule(
        loanAmount,
        scheme.interestRate,
        scheme.tenureYears,
        scheme.moratoriumMonths
      );

      const monthlyEmi = amortization.find((r) => !r.isMoratorium)?.totalPayment || 0;
      const moratoriumMonthlyInterest = amortization.find((r) => r.isMoratorium)?.interestPaid || 0;
      const quarterlyEmi = monthlyEmi * 3;

      const totalRepayment = amortization.reduce((acc, r) => acc + r.totalPayment, 0);
      const totalInterest = totalRepayment - loanAmount;

      const financialPayload = {
        marginCapital,
        projectCost,
        loanAmount,
        scheme,
        repayment: {
          monthlyEmi,
          quarterlyEmi,
          totalInterest,
          totalRepayment,
          moratoriumMonthlyInterest
        },
        workingCapitalBreakdown: calculateWorkingCapitalAllocation(projectCost),
        amortizationSchedule: amortization
      };

      // 3. AI Service Execution
      const feasibilityPayload = await GeminiService.analyzeBusiness({
        village: location.village,
        block: location.block || location.village,
        district: location.district,
        state: location.state || "India",
        businessCategory: businessCategory || "Dairy Enterprise",
        subCategory: subCategory || businessCategory,
        marginCapital,
        projectCost,
        loanAmount,
        schemeName: scheme.name,
        interestRate: scheme.interestRate,
        tenureYears: scheme.tenureYears,
        moratoriumMonths: scheme.moratoriumMonths,
        monthlyEmi,
        language,
        userExperience
      });

      // 4. Return Combined Payload
      return res.status(200).json({
        success: true,
        timestamp: new Date().toISOString(),
        requestSummary: { location, businessCategory, marginCapital, language },
        financial: financialPayload,
        feasibility: feasibilityPayload
      });
    } catch (error: any) {
      console.error("Error in /api/v1/analyze:", error);
      return res.status(500).json({
        success: false,
        error: error.message || "Internal server error during analysis generation."
      });
    }
  }

  /**
   * POST /api/v1/financial/calculate
   * Ultra-fast (< 5ms) deterministic preview calculation for live form keystrokes and sliders.
   */
  public static calculateFinancials(req: Request, res: Response) {
    try {
      const { marginCapital } = req.body;

      if (!marginCapital || marginCapital < 10000) {
        return res.status(400).json({
          error: "Margin capital must be a valid number of at least ₹10,000."
        });
      }

      const projectCost = marginCapital * 10;
      const scheme = selectScheme(projectCost);
      const loanAmount = Math.min(projectCost * 0.90, scheme.maxLoanLimit);

      const amortization = generateAmortizationSchedule(
        loanAmount,
        scheme.interestRate,
        scheme.tenureYears,
        scheme.moratoriumMonths
      );

      const monthlyEmi = amortization.find((r) => !r.isMoratorium)?.totalPayment || 0;
      const moratoriumMonthlyInterest = amortization.find((r) => r.isMoratorium)?.interestPaid || 0;

      return res.status(200).json({
        marginCapital,
        projectCost,
        loanAmount,
        scheme,
        monthlyEmi,
        quarterlyEmi: monthlyEmi * 3,
        moratoriumMonthlyInterest
      });
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  /**
   * POST /api/v1/simulate
   * Cash-Flow Stress Test Simulator controller.
   */
  public static simulateStressTestController(req: Request, res: Response) {
    try {
      const { loanAmount, monthlyEmi, baselineRevenue, baselineExpenses, revenueDropPercent, expenseIncreasePercent } = req.body;

      if (!baselineRevenue || !baselineExpenses || monthlyEmi === undefined) {
        return res.status(400).json({ error: "Missing required simulation input parameters." });
      }

      const simulationResult = simulateStressTest({
        loanAmount: loanAmount || 900000,
        monthlyEmi: monthlyEmi || 13998,
        baselineRevenue: baselineRevenue || 75000,
        baselineExpenses: baselineExpenses || 40000,
        revenueDropPercent: revenueDropPercent || 0,
        expenseIncreasePercent: expenseIncreasePercent || 0
      });

      return res.status(200).json({
        success: true,
        result: simulationResult
      });
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  /**
   * POST /api/v1/advisor
   * AI Business Advisor chat controller.
   */
  public static async askAdvisorController(req: Request, res: Response) {
    try {
      const { question, context, language = "en" } = req.body;

      if (!question) {
        return res.status(400).json({ error: "Question parameter is required." });
      }

      const answer = await GeminiService.askAdvisor(question, context || {}, language);

      return res.status(200).json({
        success: true,
        answer,
        suggestedFollowUps: [
          "How can I set up a 3-month EMI reserve?",
          "What state government subsidies apply to my sector?"
        ]
      });
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  /**
   * POST /api/v1/compare
   * Side-by-side business comparison controller.
   */
  public static async compareBusinessesController(req: Request, res: Response) {
    try {
      const { location, marginCapital, businesses = ["Dairy Enterprise", "Retail Kirana Shop", "Poultry Farming"] } = req.body;

      const rawResult = await GeminiService.compareBusinesses(
        location || { village: "Veraval", district: "Gir Somnath" },
        marginCapital || 100000,
        businesses
      );

      let comparisonList: any[] = [];
      let verdictText = `${businesses[0]} is recommended due to higher daily cash flow liquidity and shorter payback period for ${location?.village || "your area"}.`;

      if (Array.isArray(rawResult)) {
        comparisonList = rawResult;
      } else if (rawResult && typeof rawResult === "object") {
        if (Array.isArray(rawResult.comparison)) {
          comparisonList = rawResult.comparison;
        }
        if (rawResult.verdict) {
          verdictText = rawResult.verdict;
        }
      }

      return res.status(200).json({
        success: true,
        location,
        marginCapital,
        comparison: comparisonList,
        verdict: verdictText
      });
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }
}
