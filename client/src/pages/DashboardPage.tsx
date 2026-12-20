import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, MapPin, Users, Target, ShieldAlert, Award, TrendingUp, 
  MessageSquare, FileText, ArrowRight, CheckSquare, Square, RefreshCw, Send, X, Sliders, AlertTriangle, CheckCircle2,
  Calendar, Layers, Scale, Plus, Trash2, Loader2, Sparkles
} from "lucide-react";
import { AnalysisResponse } from "../types/analysis";
import { AudioReadoutButton } from "../components/voice/AudioReadoutButton";
import { VoiceDictationButton } from "../components/voice/VoiceDictationButton";
import { EnterprisePdfExporter } from "../components/pdf/EnterprisePdfExporter";
import { ApiClient } from "../services/api-client";
import { useLanguage } from "../context/LanguageContext";
import { BUSINESS_CATEGORIES } from "../data/business-categories";

interface DashboardPageProps {
  data: AnalysisResponse;
  onNavigateToFinancials?: () => void;
  onNavigateToCompare?: () => void;
  onNewAnalysis: () => void;
}

const POPULAR_COMPARE_OPTIONS = Array.from(
  new Set(BUSINESS_CATEGORIES.flatMap((cat) => cat.subCategories))
).slice(0, 24);

export const DashboardPage: React.FC<DashboardPageProps> = ({
  data,
  onNavigateToFinancials,
  onNavigateToCompare,
  onNewAnalysis,
}) => {
  const { t, language } = useLanguage();

  const financial = data.financial;
  const feasibility = data.feasibility;
  const requestSummary = data.requestSummary;

  // Format title helper ensuring no duplicate "Enterprise Enterprise"
  const formatTitle = (cat?: string, sub?: string) => {
    const subClean = sub?.trim();
    const catClean = cat?.trim();

    if (subClean && subClean !== catClean && subClean.toUpperCase() !== "OTHER") {
      if (
        subClean.toLowerCase().endsWith("enterprise") ||
        subClean.toLowerCase().endsWith("farming") ||
        subClean.toLowerCase().endsWith("store") ||
        subClean.toLowerCase().endsWith("shop")
      ) {
        return subClean;
      }
      return `${subClean} Enterprise`;
    }

    if (catClean) {
      if (catClean.toLowerCase().endsWith("enterprise")) {
        return catClean;
      }
      return `${catClean} Enterprise`;
    }

    return "Proposed Micro-Enterprise";
  };

  const displayTitle = formatTitle(requestSummary.businessCategory, requestSummary.subCategory);

  // Safe Array Extractors
  const targetSegments = feasibility.marketReach?.targetSegments || ["Rural Village Households", "Local Eateries & Tea Vendors"];
  const distributionChannels = feasibility.marketReach?.distributionChannels || ["Direct Home Delivery", "Local Haat Sales"];
  const nearbyBusinesses = feasibility.competitors?.nearbyBusinesses || [];
  const opportunities = feasibility.opportunities || [];
  const risks = feasibility.risks || [];

  const strengths = feasibility.swot?.strengths || [];
  const weaknesses = feasibility.swot?.weaknesses || [];
  const swotOpportunities = feasibility.swot?.opportunities || [];
  const threats = feasibility.swot?.threats || [];

  // Roadmap extraction helper
  const getTasks = (phaseObj: any) => {
    if (!phaseObj) return [];
    if (Array.isArray(phaseObj.tasks)) return phaseObj.tasks;
    if (Array.isArray(phaseObj)) return phaseObj;
    return [];
  };

  const phase1Tasks = getTasks(feasibility.actionPlan?.phase1);
  const phase2Tasks = getTasks(feasibility.actionPlan?.phase2);
  const phase3Tasks = getTasks(feasibility.actionPlan?.phase3);

  // Interactive Stress Test Simulator State
  const [revenueDrop, setRevenueDrop] = useState(15);
  const [expenseIncrease, setExpenseIncrease] = useState(10);
  const [simResult, setSimResult] = useState<{
    stressedProfit: number;
    surplusCash: number;
    dscr: number;
    safetyStatus: "SAFE" | "WARN" | "CRITICAL";
    safetyLabel: string;
  } | null>(null);

  // Chat Drawer State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatQuestion, setChatQuestion] = useState("");
  const initialWelcomeText = language === "hi"
    ? `नमस्ते! 🙏 मैं आपका RuralBiz AI संस्थागत सलाहकार हूँ। मैंने ${requestSummary.location?.village || "आपके गांव"} में ${displayTitle} के लिए आपकी रिपोर्ट की समीक्षा की है। मुझसे कोई भी प्रश्न पूछें!`
    : `Namaste! 🙏 I am your RuralBiz AI Advisor. I have reviewed your report for ${displayTitle} in ${requestSummary.location?.village || "your village"}. Ask me any question!`;

  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
    {
      sender: "ai",
      text: initialWelcomeText
    }
  ]);
  const [isAskingAdvisor, setIsAskingAdvisor] = useState(false);

  // Interactive Checklist State for 90-Day Plan
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});

  // Primary Idea for report is locked as index 0
  const primaryIdea = (requestSummary as any)?.subCategory || requestSummary?.businessCategory || "Dairy Farming";

  // Financial Schedule Pagination State inside Report Page
  const [showFullSchedule, setShowFullSchedule] = useState(false);

  // Compare Ideas State inside Report Page (Primary idea locked at index 0)
  const [compareBusinesses, setCompareBusinesses] = useState<string[]>([
    primaryIdea,
    "Poultry Farming",
    "Kirana Store"
  ]);
  const [customCompareInput, setCustomCompareInput] = useState("");
  const [isComparing, setIsComparing] = useState(false);
  const [comparisonResult, setComparisonResult] = useState<{
    comparison: Array<{
      business: string;
      viabilityScore: number;
      startupTime: string;
      dailyCashFlow: string;
      risk: string;
      keyAdvantage?: string;
      keyChallenge?: string;
      recommended: boolean;
    }>;
    verdict: string;
  } | null>(null);

  // Fetch initial comparison for report page
  useEffect(() => {
    let isMounted = true;
    setIsComparing(true);

    ApiClient.compareBusinesses(
      requestSummary.location || { village: "Veraval", district: "Gir Somnath", state: "Gujarat" },
      financial.marginCapital || 100000,
      compareBusinesses
    )
      .then((res) => {
        if (isMounted) {
          const list = Array.isArray(res?.comparison)
            ? res.comparison
            : Array.isArray(res)
            ? res
            : [];
          setComparisonResult({
            comparison: list,
            verdict: res?.verdict || "Side-by-side comparison complete."
          });
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (isMounted) setIsComparing(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const toggleTask = (taskId: string) => {
    setCheckedTasks((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  // Run Cash Flow Stress Test Simulation
  const handleRunSimulation = async () => {
    try {
      const monthlyEmi = financial.repayment?.monthlyEmi || 13998;
      const baselineRevenue = Math.round(monthlyEmi * 5.3);
      const baselineExpenses = Math.round(baselineRevenue * 0.55);

      const res = await ApiClient.simulateStressTest({
        loanAmount: financial.loanAmount || 900000,
        monthlyEmi,
        baselineRevenue,
        baselineExpenses,
        revenueDropPercent: revenueDrop,
        expenseIncreasePercent: expenseIncrease
      });

      if (res.result?.stressed) {
        setSimResult({
          stressedProfit: res.result.stressed.stressedNetProfit,
          surplusCash: res.result.stressed.surplusCash,
          dscr: res.result.stressed.dscr,
          safetyStatus: res.result.stressed.safetyStatus,
          safetyLabel: res.result.stressed.safetyLabel
        });
      }
    } catch (err) {
      console.error("Stress simulation error:", err);
    }
  };

  // Ask AI Advisor Q&A
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatQuestion.trim() || isAskingAdvisor) return;

    const userQ = chatQuestion;
    setChatQuestion("");
    setChatMessages((prev) => [...prev, { sender: "user", text: userQ }]);
    setIsAskingAdvisor(true);

    try {
      const res = await ApiClient.askAdvisor(userQ, data, language);
      setChatMessages((prev) => [...prev, { sender: "ai", text: res.answer || "Thank you for your question. I am analyzing your business report details." }]);
    } catch (err) {
      const emi = financial.repayment?.monthlyEmi || 13998;
      const biz = requestSummary.businessCategory || "enterprise";
      const vil = requestSummary.location?.village || "your area";
      setChatMessages((prev) => [
        ...prev,
        { sender: "ai", text: `For your ${biz} in ${vil}, your monthly EMI is ₹${emi.toLocaleString("en-IN")}. Maintain a 3-month EMI reserve buffer and focus on building steady local customer relationships.` }
      ]);
    } finally {
      setIsAskingAdvisor(false);
    }
  };

  // Run Comparison inside Report Page
  const handleRunComparisonReport = async () => {
    if (compareBusinesses.length < 2) return;
    setIsComparing(true);

    try {
      const res = await ApiClient.compareBusinesses(
        requestSummary.location || { village: "Veraval", district: "Gir Somnath", state: "Gujarat" },
        financial.marginCapital || 100000,
        compareBusinesses
      );
      const list = Array.isArray(res?.comparison)
        ? res.comparison
        : Array.isArray(res)
        ? res
        : [];
      setComparisonResult({
        comparison: list,
        verdict: res?.verdict || "Side-by-side comparison complete."
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsComparing(false);
    }
  };

  const handleAddCustomCompare = () => {
    const trimmed = customCompareInput.trim();
    if (!trimmed || trimmed === primaryIdea || compareBusinesses.includes(trimmed)) return;

    if (compareBusinesses.length >= 3) {
      setCompareBusinesses([primaryIdea, compareBusinesses[1], trimmed]);
    } else {
      setCompareBusinesses([...compareBusinesses, trimmed]);
    }

    setCustomCompareInput("");
  };

  const toggleCompareChip = (b: string) => {
    if (b === primaryIdea) return; // Primary idea is locked and non-removable!
    if (compareBusinesses.includes(b)) {
      if (compareBusinesses.length > 2) {
        setCompareBusinesses(compareBusinesses.filter((i) => i !== b));
      }
    } else {
      if (compareBusinesses.length < 3) {
        setCompareBusinesses([...compareBusinesses, b]);
      }
    }
  };

  const scheduleRows = financial.amortizationSchedule || [];
  const displayedScheduleRows = showFullSchedule ? scheduleRows : scheduleRows.slice(0, 12);

  return (
    <div className="py-6 space-y-10 max-w-7xl mx-auto">
      
      {/* SECTION 1: HEADER & EXECUTIVE FEASIBILITY SUMMARY */}
      <section className="white-card p-6 sm:p-10 relative overflow-hidden space-y-6">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                FEASIBILITY REPORT
              </span>
              <span className="text-xs text-slate-400 font-medium">
                {requestSummary.location?.village || "Village"}, {requestSummary.location?.district || "District"}, {requestSummary.location?.state || "State"}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
              {displayTitle}
            </h1>
          </div>

          {/* Action Header: PDF Exporter & Voice Readout & New Analysis */}
          <div className="flex flex-wrap items-center gap-3">
            <EnterprisePdfExporter data={data} />
            <AudioReadoutButton textToRead={`${feasibility.executiveSummary || "Feasibility summary generated."}`} />
            <button
              onClick={onNewAnalysis}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-semibold bg-slate-50 transition-all"
            >
              {t("newAnalysis")}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          
          {/* Score Gauge Widget */}
          <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-50 to-white rounded-2xl border border-slate-200/80 text-center">
            <div className="relative w-32 h-32 flex items-center justify-center mb-2">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-200"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-emerald-600"
                  strokeDasharray={`${feasibility.viabilityScore || 80}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-slate-900 font-outfit">{feasibility.viabilityScore || 80}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t("outOf100")}</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                🟢 {t("strongFeasibility")}
              </span>
              <p className="text-[11px] text-slate-400">
                {t("confidence")}: <strong className="text-slate-700">{feasibility.confidenceLevel || "High"}</strong> | {t("risk")}: <strong className="text-slate-700">{feasibility.riskLevel || "Low-Medium"}</strong>
              </p>
            </div>
          </div>

          {/* Executive Feasibility Guidance */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">{t("executiveVerdict")}</h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              {feasibility.executiveSummary || "Based on local commercial geography and APMC mandi demand, your enterprise exhibits solid viability."}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("marginCapitalLabel")}</span>
                <span className="text-xs font-bold text-amber-600">₹{(financial.marginCapital || 100000).toLocaleString("en-IN")}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("eligibleLoan")}</span>
                <span className="text-xs font-bold text-emerald-600">₹{(financial.loanAmount || 900000).toLocaleString("en-IN")}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("matchedScheme")}</span>
                <span className="text-xs font-bold text-slate-800">{financial.scheme?.name || "Term Loan Scheme"}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("estimatedEmi")}</span>
                <span className="text-xs font-bold text-slate-900">₹{(financial.repayment?.monthlyEmi || 13998).toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* SECTION 2: HYPER-LOCAL MARKET REACH */}
      <section className="white-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <MapPin className="w-5 h-5 text-emerald-600" />
          <h2 className="text-base font-bold text-slate-900 font-outfit">{t("marketCatchmentHeading")}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1">
            <span className="block text-xs font-semibold text-slate-400 uppercase">{t("targetRadius")}</span>
            <span className="text-lg font-bold text-slate-900">{feasibility.marketReach?.radiusKm || "5-10 km"}</span>
            <p className="text-xs text-slate-500">{feasibility.marketReach?.estimatedPopulation || "35,000 villagers across hamlets"}</p>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-slate-400 uppercase">{t("targetSegments")}</span>
            <div className="flex flex-wrap gap-1.5">
              {targetSegments.map((seg: string, i: number) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200/60">
                  {seg}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-slate-400 uppercase">{t("distributionChannels")}</span>
            <div className="flex flex-wrap gap-1.5">
              {distributionChannels.map((ch: string, i: number) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200/60">
                  {ch}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: GROUNDED COMPETITORS ASSESSMENT */}
      <section className="white-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900 font-outfit">{t("competitorHeading")}</h2>
          </div>
          <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            {t("density")}: <strong>{feasibility.competitors?.densityRating || "Low"}</strong>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-semibold uppercase">
                <th className="py-2.5 px-3">{t("competitorUnit")}</th>
                <th className="py-2.5 px-3">{t("proximity")}</th>
                <th className="py-2.5 px-3">{t("businessType")}</th>
                <th className="py-2.5 px-3">{t("threatRating")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {nearbyBusinesses.map((c: any, i: number) => (
                <tr key={i}>
                  <td className="py-3 px-3 font-bold text-slate-900">{c.name}</td>
                  <td className="py-3 px-3">{c.distance}</td>
                  <td className="py-3 px-3">{c.type}</td>
                  <td className="py-3 px-3 font-semibold">
                    <span className={`px-2 py-0.5 rounded text-[11px] ${
                      c.threatLevel === "High" ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-800"
                    }`}>
                      {c.threatLevel} Threat
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 4: SWOT MATRIX */}
      <section className="white-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <Target className="w-5 h-5 text-emerald-600" />
          <h2 className="text-base font-bold text-slate-900 font-outfit">{t("swotHeading")}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
            <h3 className="text-xs font-extrabold text-emerald-900 uppercase">💪 {t("strengths")}</h3>
            <ul className="space-y-1.5 text-xs text-emerald-950 font-medium list-disc list-inside">
              {strengths.map((s: string, i: number) => <li key={i}>{s}</li>)}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200/80 space-y-2">
            <h3 className="text-xs font-extrabold text-rose-900 uppercase">⚠️ {t("weaknesses")}</h3>
            <ul className="space-y-1.5 text-xs text-rose-950 font-medium list-disc list-inside">
              {weaknesses.map((w: string, i: number) => <li key={i}>{w}</li>)}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80 space-y-2">
            <h3 className="text-xs font-extrabold text-blue-900 uppercase">🎯 {t("opportunities")}</h3>
            <ul className="space-y-1.5 text-xs text-blue-950 font-medium list-disc list-inside">
              {swotOpportunities.map((o: string, i: number) => <li key={i}>{o}</li>)}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2">
            <h3 className="text-xs font-extrabold text-amber-900 uppercase">🛡️ {t("threats")}</h3>
            <ul className="space-y-1.5 text-xs text-amber-950 font-medium list-disc list-inside">
              {threats.map((t: string, i: number) => <li key={i}>{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 5: PRICING & RISK MATRIX */}
      <section className="white-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <ShieldAlert className="w-5 h-5 text-emerald-600" />
          <h2 className="text-base font-bold text-slate-900 font-outfit">{t("pricingRiskHeading")}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
            <span className="text-xs font-extrabold text-slate-700 uppercase block">{t("pricingBasis")}</span>
            <div className="flex items-baseline gap-3">
              <span className="text-xl font-extrabold text-emerald-700">{feasibility.pricing?.suggestedPriceRange || "₹65 - ₹85"}</span>
              <span className="text-xs text-slate-400 font-medium">Starting: {feasibility.pricing?.recommendedStartingPrice || "₹75"}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              {feasibility.pricing?.basis || "Based on regional APMC mandi rates and competitor retail margins."}
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-extrabold text-slate-700 uppercase block">{t("riskMitigation")}</span>
            <div className="space-y-2">
              {risks.map((r: any, i: number) => (
                <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-900">{r.riskCategory}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-100 text-amber-800">{r.severity} Severity</span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">{r.mitigation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CASH FLOW STRESS TEST SIMULATOR */}
      <section className="white-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-slate-900 font-outfit flex items-center gap-2">
              <Sliders className="w-5 h-5 text-emerald-600" />
              {t("stressTestHeading")}
            </h2>
            <p className="text-xs text-slate-500">
              {t("stressTestSubheading")}
            </p>
          </div>

          <button
            onClick={handleRunSimulation}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-sm transition-all flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t("runStressTest")}</span>
          </button>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">{t("salesDecrease")}:</span>
              <span className="text-red-600 font-bold">-{revenueDrop}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="5"
              value={revenueDrop}
              onChange={(e) => setRevenueDrop(Number(e.target.value))}
              className="w-full accent-red-500 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">{t("expenseInflation")}:</span>
              <span className="text-amber-600 font-bold">+{expenseIncrease}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="5"
              value={expenseIncrease}
              onChange={(e) => setExpenseIncrease(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>
        </div>

        {/* REPLACED DARK CARD WITH SLEEK LIGHT EMERALD CARD */}
        {simResult && (
          <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50/80 via-white to-slate-50 border-2 border-emerald-500/20 text-slate-900 space-y-4 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-100">
              <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">{t("stressedCapacity")}</span>
              <span className={`px-3 py-0.5 rounded-full text-xs font-extrabold ${
                simResult.safetyStatus === "SAFE" ? "bg-emerald-600 text-white" : simResult.safetyStatus === "WARN" ? "bg-amber-500 text-white" : "bg-red-500 text-white"
              }`}>
                {simResult.safetyStatus} STATUS (DSCR: {simResult.dscr})
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="block text-[10px] text-slate-400 font-semibold uppercase">{t("stressedProfit")}</span>
                <span className="text-sm sm:text-base font-extrabold text-slate-900">₹{simResult.stressedProfit.toLocaleString("en-IN")}</span>
              </div>
              <div className="bg-amber-50/80 p-3 rounded-xl border border-amber-200/80">
                <span className="block text-[10px] text-amber-800 font-semibold uppercase">{t("requiredEmi")}</span>
                <span className="text-sm sm:text-base font-extrabold text-amber-800">₹{(financial.repayment?.monthlyEmi || 13998).toLocaleString("en-IN")}</span>
              </div>
              <div className="bg-emerald-50/80 p-3 rounded-xl border border-emerald-200/80">
                <span className="block text-[10px] text-emerald-800 font-semibold uppercase">{t("surplusBuffer")}</span>
                <span className="text-sm sm:text-base font-extrabold text-emerald-800">₹{simResult.surplusCash.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="text-xs text-slate-600 leading-relaxed pt-1 font-medium">
              <strong>{t("advisorAssessment")}:</strong> {simResult.safetyLabel}
            </div>
          </div>
        )}
      </section>

      {/* SECTION 7: FULL FINANCIAL LOAN AMORTIZATION SCHEDULE (INTEGRATED ON REPORT PAGE) */}
      <section className="white-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900 font-outfit">{t("amortizationHeading")}</h2>
          </div>
          <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            {financial.scheme?.moratoriumMonths || 6} {t("graceMoratorium")}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-semibold uppercase">
                <th className="py-2.5 px-3">{t("monthCol")}</th>
                <th className="py-2.5 px-3">{t("statusCol")}</th>
                <th className="py-2.5 px-3">{t("openingPrincipal")}</th>
                <th className="py-2.5 px-3">{t("principalPaid")}</th>
                <th className="py-2.5 px-3">{t("interestPaid")}</th>
                <th className="py-2.5 px-3">{t("totalPayment")}</th>
                <th className="py-2.5 px-3">{t("closingBalance")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {displayedScheduleRows.map((row: any) => (
                <tr key={row.month} className={row.isMoratorium ? "bg-amber-50/40" : ""}>
                  <td className="py-3 px-3 font-bold text-slate-900">{t("monthCol")} {row.month}</td>
                  <td className="py-3 px-3">
                    {row.isMoratorium ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                        {t("moratoriumGrace")}
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {t("regularRepayment")}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3">₹{row.openingBalance.toLocaleString("en-IN")}</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">₹{row.principalPaid.toLocaleString("en-IN")}</td>
                  <td className="py-3 px-3 text-slate-500">₹{row.interestPaid.toLocaleString("en-IN")}</td>
                  <td className="py-3 px-3 font-extrabold text-emerald-700">₹{row.totalPayment.toLocaleString("en-IN")}</td>
                  <td className="py-3 px-3">₹{row.closingBalance.toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {scheduleRows.length > 12 && (
          <div className="text-center pt-2">
            <button
              onClick={() => setShowFullSchedule(!showFullSchedule)}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
            >
              {showFullSchedule ? t("showFirst12") : t("viewFullSchedule")}
            </button>
          </div>
        )}
      </section>

      {/* SECTION 8: MULTI-ENTERPRISE SIDE-BY-SIDE COMPARISON (INTEGRATED ON REPORT PAGE) */}
      <section className="white-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900 font-outfit">{t("multiCompareHeading")}</h2>
          </div>
          <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
            Enterprise Comparison Matrix
          </span>
        </div>

        {/* Selected List & Options Chips */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 mr-2">{t("selectedLabel")}:</span>
            {compareBusinesses.map((b, idx) => {
              const isPrimary = idx === 0 || b === primaryIdea;
              return (
                <span
                  key={b}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                    isPrimary
                      ? "bg-emerald-700 text-white shadow-sm"
                      : "bg-slate-800 text-white"
                  }`}
                >
                  {idx + 1}. {b} {isPrimary && <span className="text-[10px] bg-emerald-800 text-emerald-100 px-1.5 py-0.5 rounded font-extrabold">🔒 {t("primaryIdea")}</span>}
                  {!isPrimary && compareBusinesses.length > 2 && (
                    <button
                      type="button"
                      onClick={() => setCompareBusinesses(compareBusinesses.filter((i) => i !== b))}
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </span>
              );
            })}
          </div>

          {/* Chips */}
          <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-2 border rounded-xl bg-slate-50">
            {POPULAR_COMPARE_OPTIONS.map((opt) => {
              const isSel = compareBusinesses.includes(opt);
              const isPrimary = opt === primaryIdea;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={isPrimary}
                  onClick={() => toggleCompareChip(opt)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                    isPrimary
                      ? "bg-emerald-100 text-emerald-800 border-emerald-300 cursor-not-allowed opacity-80"
                      : isSel
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {isPrimary ? `🔒 ${opt} (${t("reportIdea")})` : isSel ? `✓ ${opt}` : `+ ${opt}`}
                </button>
              );
            })}
          </div>

          {/* Custom Input */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={customCompareInput}
              onChange={(e) => setCustomCompareInput(e.target.value)}
              placeholder="Or type custom enterprise idea to compare..."
              className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            <button
              type="button"
              onClick={handleAddCustomCompare}
              className="px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold hover:bg-emerald-100"
            >
              + Add
            </button>
            <button
              type="button"
              onClick={handleRunComparisonReport}
              disabled={isComparing || compareBusinesses.length < 2}
              className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 disabled:opacity-50 flex items-center gap-1.5 shadow-sm font-outfit"
            >
              {isComparing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{isComparing ? "Comparing..." : t("runComparison")}</span>
            </button>
          </div>
        </div>

        {/* Comparison Result Table (VIABILITY SCORE ROW HIDDEN PER DIRECTIVE) */}
        {comparisonResult && Array.isArray(comparisonResult.comparison) && comparisonResult.comparison.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-semibold uppercase">
                    <th className="py-2.5 px-3">{t("evalCriteria")}</th>
                    {comparisonResult.comparison.map((item, idx) => (
                      <th key={idx} className="py-2.5 px-3 text-slate-900 font-bold font-outfit text-sm">
                        {item.business} {item.recommended && <span className="text-[10px] text-emerald-600 font-bold">(RECOMMENDED)</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-900">{t("launchTimeline")}</td>
                    {comparisonResult.comparison.map((item, idx) => (
                      <td key={idx} className="py-2.5 px-3 font-semibold text-slate-800">{item.startupTime}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-900">{t("cashFlowLiquidity")}</td>
                    {comparisonResult.comparison.map((item, idx) => (
                      <td key={idx} className="py-2.5 px-3">{item.dailyCashFlow}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-900">{t("riskProfile")}</td>
                    {comparisonResult.comparison.map((item, idx) => (
                      <td key={idx} className="py-2.5 px-3 font-bold text-slate-800">{item.risk}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* REPLACED DARK VERDICT BOX WITH SLEEK LIGHT EMERALD CARD */}
            <div className="bg-gradient-to-br from-emerald-50 via-white to-slate-50 border-2 border-emerald-500/20 text-slate-900 p-5 rounded-2xl space-y-1 shadow-sm">
              <span className="text-[10px] text-emerald-800 font-extrabold uppercase tracking-wider block">{t("aiVerdict")}</span>
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">"{comparisonResult.verdict}"</p>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 9: 90-DAY OPERATIONAL ROADMAP */}
      <section className="white-card p-6 sm:p-8 space-y-6">
        <h2 className="text-lg font-bold text-slate-900 font-outfit">{t("roadmapHeading")}</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <span className="text-xs font-extrabold text-emerald-700 uppercase bg-emerald-100 px-2.5 py-1 rounded">
              {t("phase1")} ({feasibility.actionPlan?.phase1?.days || "0-30 Days"})
            </span>
            <ul className="space-y-2 pt-2 text-xs text-slate-700">
              {phase1Tasks.map((t: string, idx: number) => {
                const id = `p1-${idx}`;
                const isDone = !!checkedTasks[id];
                return (
                  <li key={id} onClick={() => toggleTask(id)} className="flex items-start gap-2 cursor-pointer select-none">
                    {isDone ? <CheckSquare className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" /> : <Square className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />}
                    <span className={isDone ? "line-through text-slate-400" : ""}>{t}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <span className="text-xs font-extrabold text-amber-700 uppercase bg-amber-100 px-2.5 py-1 rounded">
              {t("phase2")} ({feasibility.actionPlan?.phase2?.days || "31-60 Days"})
            </span>
            <ul className="space-y-2 pt-2 text-xs text-slate-700">
              {phase2Tasks.map((t: string, idx: number) => {
                const id = `p2-${idx}`;
                const isDone = !!checkedTasks[id];
                return (
                  <li key={id} onClick={() => toggleTask(id)} className="flex items-start gap-2 cursor-pointer select-none">
                    {isDone ? <CheckSquare className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" /> : <Square className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />}
                    <span className={isDone ? "line-through text-slate-400" : ""}>{t}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <span className="text-xs font-extrabold text-blue-700 uppercase bg-blue-100 px-2.5 py-1 rounded">
              {t("phase3")} ({feasibility.actionPlan?.phase3?.days || "61-90 Days"})
            </span>
            <ul className="space-y-2 pt-2 text-xs text-slate-700">
              {phase3Tasks.map((t: string, idx: number) => {
                const id = `p3-${idx}`;
                const isDone = !!checkedTasks[id];
                return (
                  <li key={id} onClick={() => toggleTask(id)} className="flex items-start gap-2 cursor-pointer select-none">
                    {isDone ? <CheckSquare className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" /> : <Square className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />}
                    <span className={isDone ? "line-through text-slate-400" : ""}>{t}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* FLOATING AI ADVISOR CHAT BUTTON & SLEEK WIDGET */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="px-4 py-2.5 rounded-2xl bg-emerald-600 text-white font-extrabold text-xs hover:bg-emerald-700 shadow-xl shadow-emerald-600/30 transition-all flex items-center gap-2 font-outfit transform hover:scale-105"
        >
          <MessageSquare className="w-4 h-4" />
          <span>{isChatOpen ? t("closeAdvisor") : t("askAdvisor")}</span>
        </button>
      </div>

      {isChatOpen && (
        <div className="fixed bottom-20 right-6 z-50 w-[92vw] sm:w-[400px] h-[480px] max-h-[75vh] bg-white rounded-3xl shadow-2xl border border-emerald-500/20 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200 backdrop-blur-xl">
          
          {/* Header */}
          <div className="p-3.5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white flex items-center justify-center font-extrabold text-xs shadow-sm">
                AI
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-bold text-white font-outfit">RuralBiz AI Advisor</h4>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </div>
                <span className="text-[10px] text-slate-400 block truncate max-w-[220px]">
                  {displayTitle} • {requestSummary.location?.village || "Village"}
                </span>
              </div>
            </div>
            <button 
              onClick={() => setIsChatOpen(false)} 
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="p-3.5 flex-1 overflow-y-auto space-y-3 bg-slate-50/50 text-xs">
            {chatMessages.map((msg, i) => {
              const isUser = msg.sender === "user";
              return (
                <div key={i} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl leading-relaxed ${
                    isUser
                      ? "bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-tr-none shadow-sm font-medium"
                      : "bg-white text-slate-800 rounded-tl-none border border-slate-200/80 shadow-sm font-medium"
                  }`}>
                    {isUser ? (
                      msg.text
                    ) : (
                      <div className="space-y-1.5">
                        {msg.text.split("\n").map((l) => l.trim()).filter((l) => l.length > 0).map((line, idx) => {
                          let trimmed = line;
                          const isBullet = /^[*\-\•]\s+/.test(trimmed) || /^\d+[\.\)]\s+/.test(trimmed);
                          if (isBullet) {
                            trimmed = trimmed.replace(/^[*\-\•]\s+/, "").replace(/^\d+[\.\)]\s+/, "");
                          }

                          const parts = trimmed.split(/(\*\*.*?\*\*)/g);
                          const renderedContent = parts.map((part, pIdx) => {
                            if (part.startsWith("**") && part.endsWith("**")) {
                              return (
                                <strong key={pIdx} className="font-extrabold text-slate-900">
                                  {part.slice(2, -2)}
                                </strong>
                              );
                            }
                            return part;
                          });

                          if (isBullet) {
                            return (
                              <div key={idx} className="flex items-start gap-1.5 pl-0.5 my-1">
                                <span className="text-emerald-600 font-bold flex-shrink-0 mt-0.5">•</span>
                                <span className="flex-1">{renderedContent}</span>
                              </div>
                            );
                          }

                          return <p key={idx} className="my-0.5 leading-relaxed">{renderedContent}</p>;
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {isAskingAdvisor && (
              <div className="flex justify-start text-[11px] text-emerald-700 font-semibold items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200/60 w-fit animate-pulse">
                <Loader2 className="w-3 h-3 animate-spin text-emerald-600" />
                <span>{t("advisorReviewing")}</span>
              </div>
            )}
          </div>

          {/* Input Bar with Integrated Voice Dictation & Send Button */}
          <form onSubmit={handleSendChat} className="p-3 border-t border-slate-200 bg-white flex items-center gap-1.5 relative">
            <div className="relative flex-1 flex items-center">
              <input
                type="text"
                value={chatQuestion}
                onChange={(e) => setChatQuestion(e.target.value)}
                placeholder={t("askPlaceholder")}
                className="w-full pl-3 pr-9 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
              />
              <VoiceDictationButton
                onSpeechResult={(text) => setChatQuestion((prev) => (prev ? `${prev} ${text}` : text))}
                className="absolute right-1"
              />
            </div>
            <button
              type="submit"
              disabled={isAskingAdvisor || !chatQuestion.trim()}
              className="p-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-40 transition-all flex-shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
};
