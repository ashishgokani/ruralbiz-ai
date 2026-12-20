/**
 * Client-Side Instant (< 1ms) Deterministic Financial Engine
 * Guarantees zero-lag calculation updates on slider drags, button clicks, and keystrokes.
 */

export interface InstantFinancialResult {
  marginCapital: number;
  projectCost: number;
  loanAmount: number;
  isCapped: boolean;
  schemeId: string;
  schemeName: string;
  interestRate: number;
  tenureYears: number;
  moratoriumMonths: number;
  monthlyEmi: number;
  quarterlyEmi: number;
  capDisclaimer?: string;
}

export function computeInstantFinancials(marginCapital: number): InstantFinancialResult {
  const safeMargin = Math.max(10000, marginCapital || 10000);
  const projectCost = safeMargin * 10; // Project cost is 10x margin money (10% contribution)

  let schemeId = "MICRO_FINANCE";
  let schemeName = "Micro Finance Scheme";
  let interestRate = 6.5;
  let tenureYears = 3;
  let moratoriumMonths = 3;
  let maxLoanLimit = 125000;
  let isCapped = false;
  let capDisclaimer: string | undefined = undefined;

  if (projectCost <= 140000) {
    schemeId = "MICRO_FINANCE";
    schemeName = "Micro Finance Scheme";
    interestRate = 6.5;
    tenureYears = 3;
    moratoriumMonths = 3;
    maxLoanLimit = 125000;
  } else if (projectCost <= 5000000) {
    schemeId = "TERM_LOAN";
    schemeName = "Term Loan Scheme";
    interestRate = 8.0;
    tenureYears = 7;
    moratoriumMonths = 6;
    maxLoanLimit = 4500000;
  } else {
    schemeId = "CAP_EXCEEDED";
    schemeName = "Term Loan Scheme (Maximum Cap)";
    interestRate = 8.0;
    tenureYears = 7;
    moratoriumMonths = 6;
    maxLoanLimit = 4500000;
    isCapped = true;
    capDisclaimer = "Government scheme loan is capped at ₹45.00 Lakh (90% of ₹50.00 Lakh project ceiling). Additional project capital must be self-financed or sourced via commercial bank loans.";
  }

  const rawLoan = projectCost * 0.90;
  let loanAmount = Math.min(rawLoan, maxLoanLimit);

  if (rawLoan > maxLoanLimit && !isCapped) {
    isCapped = true;
    capDisclaimer = `Loan amount is capped at ₹${(maxLoanLimit / 100000).toFixed(2)} Lakh under ${schemeName} guidelines.`;
  }

  // Calculate post-moratorium monthly EMI
  const monthlyRate = interestRate / (12 * 100);
  const totalMonths = tenureYears * 12;
  const repayMonths = totalMonths - moratoriumMonths;

  let monthlyEmi = 0;
  if (monthlyRate > 0 && repayMonths > 0) {
    monthlyEmi = Math.round(
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, repayMonths)) /
        (Math.pow(1 + monthlyRate, repayMonths) - 1)
    );
  }

  return {
    marginCapital: safeMargin,
    projectCost,
    loanAmount,
    isCapped,
    schemeId,
    schemeName,
    interestRate,
    tenureYears,
    moratoriumMonths,
    monthlyEmi,
    quarterlyEmi: monthlyEmi * 3,
    capDisclaimer
  };
}
