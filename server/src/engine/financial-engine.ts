/**
 * Deterministic Financial Engine for RuralBiz AI
 * 
 * Implements government loan scheme routing, moratorium calculations, 
 * post-moratorium EMI amortization tables, working capital allocations, 
 * and cash-flow stress testing (Debt Service Coverage Ratio).
 */

export interface SchemeDetails {
  id: "MICRO_FINANCE" | "TERM_LOAN" | "CAP_EXCEEDED";
  name: string;
  interestRate: number;        // Annual interest rate in %
  tenureYears: number;         // Total loan tenure in years
  tenureMonths: number;        // Total loan tenure in months
  moratoriumMonths: number;    // Moratorium grace period in months
  maxLoanLimit: number;        // Maximum loan cap in ₹
  description: string;         // Plain text description of scheme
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

export interface WorkingCapitalBreakdown {
  rawMaterials: number;       // 50% allocation
  machineryEquipment: number; // 30% allocation
  utilitiesTransport: number; // 10% allocation
  emergencyBuffer: number;    // 10% allocation
}

export interface StressTestInput {
  loanAmount: number;
  monthlyEmi: number;
  baselineRevenue: number;
  baselineExpenses: number;
  revenueDropPercent: number;    // e.g. 20 for -20%
  expenseIncreasePercent: number; // e.g. 10 for +10%
}

export interface StressTestResult {
  baseline: {
    revenue: number;
    expenses: number;
    netProfit: number;
    emi: number;
    surplusCash: number;
    dscr: number;
  };
  stressed: {
    stressedRevenue: number;
    stressedExpenses: number;
    stressedNetProfit: number;
    emi: number;
    surplusCash: number;
    dscr: number;
    safetyStatus: "SAFE" | "WARN" | "CRITICAL";
    safetyLabel: string;
    recommendations: string[];
  };
}

/**
 * Routes the proposed enterprise to the appropriate government loan scheme based on Project Cost.
 * 
 * Rules from problem statement:
 * - Micro Finance Scheme: Project cost up to ₹1.40 Lakh. Up to 90% funding (max ₹1.25 Lakh) @ 6.5% p.a., 3 years tenure, 3 months moratorium.
 * - Term Loan Scheme: Project cost between ₹1.40 Lakh and ₹50.00 Lakh. Up to 90% funding (max ₹45 Lakh) @ 8.0% p.a., 7 years tenure, 6 months moratorium.
 */
export function selectScheme(projectCost: number): SchemeDetails {
  if (projectCost <= 140000) {
    return {
      id: "MICRO_FINANCE",
      name: "Micro Finance Scheme",
      interestRate: 6.5,
      tenureYears: 3,
      tenureMonths: 36,
      moratoriumMonths: 3,
      maxLoanLimit: 125000,
      description: "Concessional credit scheme for small enterprise units with project cost up to ₹1.40 Lakh."
    };
  } else if (projectCost <= 5000000) {
    return {
      id: "TERM_LOAN",
      name: "Term Loan Scheme",
      interestRate: 8.0,
      tenureYears: 7,
      tenureMonths: 84,
      moratoriumMonths: 6,
      maxLoanLimit: 4500000,
      description: "Concessional term loan scheme for larger rural projects costing between ₹1.40 Lakh and ₹50.00 Lakh."
    };
  } else {
    return {
      id: "CAP_EXCEEDED",
      name: "Term Loan Scheme (Maximum Scheme Cap)",
      interestRate: 8.0,
      tenureYears: 7,
      tenureMonths: 84,
      moratoriumMonths: 6,
      maxLoanLimit: 4500000,
      description: "Project cost exceeds maximum scheme threshold of ₹50.00 Lakh. Capped at maximum ₹45.00 Lakh concessional loan."
    };
  }
}

/**
 * Generates full month-by-month amortization schedule factoring in moratorium grace periods.
 * 
 * During Moratorium: Principal payment is ₹0. Monthly interest payment is serviced or calculated.
 * Post Moratorium: Principal + Interest amortized over remaining months using standard EMI formula:
 * EMI = P * r * (1+r)^n / ((1+r)^n - 1)
 */
export function generateAmortizationSchedule(
  loanAmount: number,
  annualRate: number,
  tenureYears: number,
  moratoriumMonths: number
): AmortizationRow[] {
  const schedule: AmortizationRow[] = [];
  const monthlyRate = annualRate / (12 * 100);
  const totalMonths = tenureYears * 12;
  const repayMonths = totalMonths - moratoriumMonths;

  // Post-moratorium monthly EMI formula
  const emi =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, repayMonths)) /
    (Math.pow(1 + monthlyRate, repayMonths) - 1);

  let balance = loanAmount;

  // Moratorium Phase (Months 1 to moratoriumMonths)
  for (let m = 1; m <= moratoriumMonths; m++) {
    const interest = balance * monthlyRate;
    schedule.push({
      month: m,
      isMoratorium: true,
      openingBalance: Math.round(balance),
      principalPaid: 0,
      interestPaid: Math.round(interest),
      totalPayment: Math.round(interest),
      closingBalance: Math.round(balance)
    });
  }

  // Repayment Phase (Months moratoriumMonths + 1 to totalMonths)
  for (let m = moratoriumMonths + 1; m <= totalMonths; m++) {
    const interest = balance * monthlyRate;
    const principal = emi - interest;
    const closing = balance - principal;

    schedule.push({
      month: m,
      isMoratorium: false,
      openingBalance: Math.round(balance),
      principalPaid: Math.round(principal),
      interestPaid: Math.round(interest),
      totalPayment: Math.round(emi),
      closingBalance: Math.round(Math.max(0, closing))
    });

    balance = closing;
  }

  return schedule;
}

/**
 * Calculates suggested working capital allocation breakdown for the project cost.
 */
export function calculateWorkingCapitalAllocation(projectCost: number): WorkingCapitalBreakdown {
  return {
    rawMaterials: Math.round(projectCost * 0.50),
    machineryEquipment: Math.round(projectCost * 0.30),
    utilitiesTransport: Math.round(projectCost * 0.10),
    emergencyBuffer: Math.round(projectCost * 0.10)
  };
}

/**
 * Cash-Flow Stress Test Simulator
 * Computes baseline vs stressed net operating profit, surplus cash, and Debt Service Coverage Ratio (DSCR).
 * DSCR = Net Operating Profit / Monthly EMI
 */
export function simulateStressTest(input: StressTestInput): StressTestResult {
  const baselineProfit = input.baselineRevenue - input.baselineExpenses;
  const baselineSurplus = baselineProfit - input.monthlyEmi;
  const baselineDscr = Number((baselineProfit / (input.monthlyEmi || 1)).toFixed(2));

  const stressedRevenue = input.baselineRevenue * (1 - input.revenueDropPercent / 100);
  const stressedExpenses = input.baselineExpenses * (1 + input.expenseIncreasePercent / 100);
  const stressedProfit = stressedRevenue - stressedExpenses;
  const stressedSurplus = stressedProfit - input.monthlyEmi;
  const stressedDscr = Number((stressedProfit / (input.monthlyEmi || 1)).toFixed(2));

  let safetyStatus: "SAFE" | "WARN" | "CRITICAL" = "SAFE";
  let safetyLabel = "Strong Cash Buffer — Excellent Repayment Safety";
  const recommendations: string[] = [];

  if (stressedDscr >= 1.5) {
    safetyStatus = "SAFE";
    safetyLabel = "Strong Cash Buffer — Excellent Repayment Safety";
    recommendations.push("Your business maintains a healthy financial buffer even under stress.");
    recommendations.push("Reinvest monthly cash surplus into expanding inventory or fodder storage.");
  } else if (stressedDscr >= 1.0) {
    safetyStatus = "WARN";
    safetyLabel = "Tight Cash Buffer — Vulnerable to Further Revenue Drops";
    recommendations.push("Maintain a 3-month EMI reserve fund (approx. 3x monthly EMI) before expanding.");
    recommendations.push("Explore direct B2C sales to capture higher retail margins.");
  } else {
    safetyStatus = "CRITICAL";
    safetyLabel = "High Shortfall Risk — Stressed Cash Flow Cannot Cover Monthly EMI";
    recommendations.push("Consider starting with a smaller project cost to reduce monthly loan obligations.");
    recommendations.push("Identify immediate cash-generating products to boost monthly revenue.");
  }

  return {
    baseline: {
      revenue: input.baselineRevenue,
      expenses: input.baselineExpenses,
      netProfit: baselineProfit,
      emi: input.monthlyEmi,
      surplusCash: baselineSurplus,
      dscr: baselineDscr
    },
    stressed: {
      stressedRevenue: Math.round(stressedRevenue),
      stressedExpenses: Math.round(stressedExpenses),
      stressedNetProfit: Math.round(stressedProfit),
      emi: input.monthlyEmi,
      surplusCash: Math.round(stressedSurplus),
      dscr: stressedDscr,
      safetyStatus,
      safetyLabel,
      recommendations
    }
  };
}
