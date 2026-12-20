/**
 * TypeScript interface definitions for RuralBiz AI Client Data Layer
 */

export interface LocationInput {
  village: string;
  block: string;
  district: string;
  state: string;
  pincode?: string;
}

export interface SchemeDetails {
  id: "MICRO_FINANCE" | "TERM_LOAN" | "CAP_EXCEEDED";
  name: string;
  interestRate: number;
  tenureYears: number;
  tenureMonths: number;
  moratoriumMonths: number;
  maxLoanLimit: number;
  description: string;
}

export interface AmortizationRow {
  month: number;
  isMoratorium: boolean;
  openingBalance: number;
  principalPaid: number;
  interestPaid: number;
  totalPayment: number;
  closingBalance: number;
}

export interface FinancialData {
  marginCapital: number;
  projectCost: number;
  loanAmount: number;
  scheme: SchemeDetails;
  repayment: {
    monthlyEmi: number;
    quarterlyEmi: number;
    totalInterest: number;
    totalRepayment: number;
    moratoriumMonthlyInterest: number;
  };
  workingCapitalBreakdown: {
    rawMaterials: number;
    machineryEquipment: number;
    utilitiesTransport: number;
    emergencyBuffer: number;
  };
  amortizationSchedule: AmortizationRow[];
}

export interface CompetitorItem {
  name: string;
  distance: string;
  type: string;
  threatLevel: "Low" | "Medium" | "High";
}

export interface OpportunityItem {
  title: string;
  impact: "High" | "Medium" | "Low";
  description: string;
}

export interface RiskItem {
  riskCategory: string;
  severity: "Low" | "Medium" | "High";
  mitigation: string;
}

export interface FeasibilityData {
  viabilityScore: number;
  confidenceLevel: "High" | "Medium" | "Low";
  riskLevel: "Low" | "Low-Medium" | "Medium" | "High";
  executiveSummary: string;
  marketReach: {
    radiusKm: string;
    estimatedPopulation: string;
    targetSegments: string[];
    distributionChannels: string[];
  };
  opportunities: OpportunityItem[];
  competitors: {
    densityRating: "Low" | "Moderate" | "High";
    identifiedCount: number;
    nearbyBusinesses: CompetitorItem[];
  };
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  pricing: {
    suggestedPriceRange: string;
    recommendedStartingPrice: string;
    basis: string;
  };
  risks: RiskItem[];
  actionPlan: {
    phase1: { days: string; tasks: string[] };
    phase2: { days: string; tasks: string[] };
    phase3: { days: string; tasks: string[] };
  };
}

export interface AnalysisResponse {
  success: boolean;
  timestamp: string;
  requestSummary: {
    location: LocationInput;
    businessCategory: string;
    subCategory?: string;
    marginCapital: number;
    language: string;
  };
  financial: FinancialData;
  feasibility: FeasibilityData;
}
