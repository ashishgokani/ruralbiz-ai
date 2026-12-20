import React, { useState, useEffect } from "react";
import { ArrowLeft, Scale, CheckCircle2, Loader2, Plus, Trash2, Sparkles } from "lucide-react";
import { LocationInput } from "../types/analysis";
import { ApiClient } from "../services/api-client";
import { useLanguage } from "../context/LanguageContext";
import { BUSINESS_CATEGORIES } from "../data/business-categories";

interface ComparePageProps {
  currentLocation?: LocationInput;
  marginCapital?: number;
  onBack: () => void;
}

// Extract flat sub-category list from all 11 main sectors
const POPULAR_COMPARE_OPTIONS = Array.from(
  new Set(BUSINESS_CATEGORIES.flatMap((cat) => cat.subCategories))
).slice(0, 24);

export const ComparePage: React.FC<ComparePageProps> = ({
  currentLocation = { village: "Veraval", block: "Patan-Veraval", district: "Gir Somnath", state: "Gujarat" },
  marginCapital = 100000,
  onBack
}) => {
  const { t } = useLanguage();

  const [selectedBusinesses, setSelectedBusinesses] = useState<string[]>([
    "Dairy Farming",
    "Poultry Farming",
    "Kirana Store"
  ]);

  const [customInput, setCustomInput] = useState("");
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

  // Fetch real Vertex AI comparison on initial load
  useEffect(() => {
    let isMounted = true;
    setIsComparing(true);

    ApiClient.compareBusinesses(currentLocation, marginCapital, selectedBusinesses)
      .then((res) => {
        if (isMounted) {
          setComparisonResult({
            comparison: res.comparison || [],
            verdict: res.verdict || "Side-by-side feasibility comparison completed."
          });
        }
      })
      .catch((err) => console.error("Initial comparison error:", err))
      .finally(() => {
        if (isMounted) setIsComparing(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const toggleBusiness = (b: string) => {
    if (selectedBusinesses.includes(b)) {
      if (selectedBusinesses.length > 2) {
        setSelectedBusinesses(selectedBusinesses.filter((item) => item !== b));
      }
    } else {
      if (selectedBusinesses.length < 3) {
        setSelectedBusinesses([...selectedBusinesses, b]);
      }
    }
  };

  const handleAddCustomBusiness = () => {
    const trimmed = customInput.trim();
    if (!trimmed) return;
    if (selectedBusinesses.includes(trimmed)) return;

    if (selectedBusinesses.length >= 3) {
      // Replace last element
      setSelectedBusinesses([selectedBusinesses[0], selectedBusinesses[1], trimmed]);
    } else {
      setSelectedBusinesses([...selectedBusinesses, trimmed]);
    }

    setCustomInput("");
  };

  const handleRunComparison = async () => {
    if (selectedBusinesses.length < 2) return;
    setIsComparing(true);

    try {
      const res = await ApiClient.compareBusinesses(currentLocation, marginCapital, selectedBusinesses);
      setComparisonResult({
        comparison: res.comparison || [],
        verdict: res.verdict || "Side-by-side comparison complete."
      });
    } catch (err) {
      console.error("Comparison execution error:", err);
    } finally {
      setIsComparing(false);
    }
  };

  return (
    <div className="py-6 space-y-8 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Overview</span>
        </button>
        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          Vertex AI Multi-Enterprise Evaluator
        </span>
      </div>

      <div className="space-y-2 text-center max-w-xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
          Compare Enterprise Ideas
        </h1>
        <p className="text-xs text-slate-500">
          Evaluate 2 to 3 micro-enterprise options for <strong>{currentLocation.village}, {currentLocation.district}</strong> with your ₹{marginCapital.toLocaleString("en-IN")} margin capital (₹{(marginCapital * 10).toLocaleString("en-IN")} project cost).
        </p>
      </div>

      {/* Enterprise Option Selection */}
      <div className="white-card p-6 space-y-6">
        
        {/* Selected List */}
        <div className="space-y-2">
          <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block">
            Selected Businesses to Compare ({selectedBusinesses.length} / 3):
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {selectedBusinesses.map((b, idx) => (
              <div
                key={b}
                className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-2 shadow-sm"
              >
                <span>{idx + 1}. {b}</span>
                {selectedBusinesses.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setSelectedBusinesses(selectedBusinesses.filter((item) => item !== b))}
                    className="text-slate-400 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Popular Sub-Categories Chips */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-600 block">Pick from Popular Enterprise Sectors:</span>
          <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-1 border rounded-xl bg-slate-50/50">
            {POPULAR_COMPARE_OPTIONS.map((opt) => {
              const isSelected = selectedBusinesses.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleBusiness(opt)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    isSelected
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {isSelected ? `✓ ${opt}` : `+ ${opt}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Input */}
        <div className="pt-2 flex items-center gap-2">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddCustomBusiness();
              }
            }}
            placeholder="Or type any custom enterprise (e.g. Goat Breeding, Solar Repair)"
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all bg-white"
          />
          <button
            type="button"
            onClick={handleAddCustomBusiness}
            className="px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 transition-all flex items-center gap-1"
          >
            <Plus className="w-4 h-4" />
            <span>Add Idea</span>
          </button>
        </div>

        {/* Compare Execution Button */}
        <div className="pt-2 text-right">
          <button
            onClick={handleRunComparison}
            disabled={isComparing || selectedBusinesses.length < 2}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 shadow-lg shadow-emerald-600/30 transition-all disabled:opacity-50 inline-flex items-center justify-center gap-2 font-outfit"
          >
            {isComparing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Evaluating via Vertex AI...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Run Google Cloud Vertex AI Comparison</span>
              </>
            )}
          </button>
        </div>

      </div>

      {/* Comparison Matrix Output */}
      {comparisonResult && (
        <div className="space-y-6 animate-in fade-in-50 duration-200">
          
          <div className="white-card p-6 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-semibold uppercase">
                  <th className="py-3.5 px-4 w-1/4">Evaluation Dimension</th>
                  {comparisonResult.comparison.map((item, idx) => (
                    <th key={idx} className="py-3.5 px-4 text-slate-900 font-bold font-outfit text-sm">
                      <div className="flex items-center gap-1.5">
                        <span>{item.business}</span>
                        {item.recommended && (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                            RECOMMENDED
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                
                {/* Viability Score */}
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-900">Vertex AI Viability Score</td>
                  {comparisonResult.comparison.map((item, idx) => (
                    <td key={idx} className="py-3.5 px-4 font-extrabold text-base text-emerald-700">
                      {item.viabilityScore} / 100
                    </td>
                  ))}
                </tr>

                {/* Estimated Launch Timeframe */}
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-900">Estimated Launch Timeframe</td>
                  {comparisonResult.comparison.map((item, idx) => (
                    <td key={idx} className="py-3.5 px-4 font-semibold text-slate-800">
                      {item.startupTime}
                    </td>
                  ))}
                </tr>

                {/* Daily Cash Flow Liquidity */}
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-900">Daily Cash Flow Liquidity</td>
                  {comparisonResult.comparison.map((item, idx) => (
                    <td key={idx} className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 font-semibold text-slate-800">
                        {item.dailyCashFlow}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Risk Profile */}
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-900">Risk Level</td>
                  {comparisonResult.comparison.map((item, idx) => (
                    <td key={idx} className="py-3.5 px-4 font-semibold">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        item.risk?.toLowerCase().includes("high")
                          ? "bg-red-100 text-red-700"
                          : "bg-emerald-100 text-emerald-800"
                      }`}>
                        {item.risk}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Key Commercial Advantage */}
                {comparisonResult.comparison.some((i) => i.keyAdvantage) && (
                  <tr>
                    <td className="py-3.5 px-4 font-bold text-slate-900">Key Commercial Advantage</td>
                    {comparisonResult.comparison.map((item, idx) => (
                      <td key={idx} className="py-3.5 px-4 text-slate-600 leading-relaxed font-medium">
                        {item.keyAdvantage || "Direct local demand in village catchment"}
                      </td>
                    ))}
                  </tr>
                )}

                {/* Key Operational Challenge */}
                {comparisonResult.comparison.some((i) => i.keyChallenge) && (
                  <tr>
                    <td className="py-3.5 px-4 font-bold text-slate-900">Key Risk / Challenge</td>
                    {comparisonResult.comparison.map((item, idx) => (
                      <td key={idx} className="py-3.5 px-4 text-amber-800 leading-relaxed font-medium">
                        {item.keyChallenge || "Working capital management for loan EMI"}
                      </td>
                    ))}
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          {/* Vertex AI Grounded Comparative Verdict Card */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 rounded-2xl space-y-2 shadow-lg">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" />
              <span>Vertex AI Grounded Comparative Verdict</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
              "{comparisonResult.verdict}"
            </p>
          </div>

        </div>
      )}

    </div>
  );
};
