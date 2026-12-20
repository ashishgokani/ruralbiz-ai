import React, { useState, useEffect, useMemo } from "react";
import { MapPin, Building2, Coins, ArrowRight, Zap, CheckCircle2, Layers, AlertCircle } from "lucide-react";
import { VoiceDictationButton } from "../components/voice/VoiceDictationButton";
import { SearchableSelect } from "../components/common/SearchableSelect";
import { LocationInput } from "../types/analysis";
import { ApiClient } from "../services/api-client";
import { useLanguage } from "../context/LanguageContext";
import { INDIA_LOCATIONS } from "../data/india-locations";
import { BUSINESS_CATEGORIES } from "../data/business-categories";
import { computeInstantFinancials } from "../utils/financial-calculator";

interface AnalyzePageProps {
  onSubmitAnalysis: (payload: {
    location: LocationInput;
    businessCategory: string;
    subCategory?: string;
    marginCapital: number;
    language: string;
    userExperience?: string;
  }) => void;
  onBack: () => void;
}

export const AnalyzePage: React.FC<AnalyzePageProps> = ({ onSubmitAnalysis, onBack }) => {
  const { language, t } = useLanguage();

  // All states list for searchable dropdown
  const allStatesList = useMemo(() => INDIA_LOCATIONS.map((loc) => loc.state).sort(), []);

  // Cascading Location Form State (No hardcoded defaults)
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedTaluka, setSelectedTaluka] = useState("");
  const [customTaluka, setCustomTaluka] = useState("");
  const [village, setVillage] = useState("");

  // Two-Tier Cascading Business Category State (No default selection!)
  const [selectedMainCategory, setSelectedMainCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [customSubCategory, setCustomSubCategory] = useState("");

  const [marginCapital, setMarginCapital] = useState<number>(100000);
  const [userExperience, setUserExperience] = useState("");

  // Dynamic AI-fetched location lists
  const [aiDistricts, setAiDistricts] = useState<string[]>([]);
  const [aiTalukas, setAiTalukas] = useState<string[]>([]);

  // Derived local dataset options
  const stateObj = INDIA_LOCATIONS.find((s) => s.state.toLowerCase() === selectedState.toLowerCase());
  const localDistricts = stateObj ? stateObj.districts.map((d) => d.name) : [];
  
  // Combine local and AI fetched districts (deduplicated)
  const combinedDistricts = Array.from(new Set([...localDistricts, ...aiDistricts])).sort();

  const districtObj = stateObj?.districts.find((d) => d.name.toLowerCase() === selectedDistrict.toLowerCase());
  const localTalukas = districtObj ? districtObj.talukas : [];

  // Combine local and AI fetched talukas (deduplicated)
  const combinedTalukas = Array.from(new Set([...localTalukas, ...aiTalukas])).sort();

  // Selected main category object
  const activeMainGroup = BUSINESS_CATEGORIES.find((c) => c.name === selectedMainCategory);
  const isOtherMainCategory = selectedMainCategory === "Other Enterprise";

  // Reset sub-category when main category changes
  const handleMainCategoryChange = (catName: string) => {
    setSelectedMainCategory(catName);
    if (catName === "Other Enterprise") {
      setSelectedSubCategory("OTHER");
    } else {
      setSelectedSubCategory("");
    }
    setCustomSubCategory("");
  };

  // Instant Client-Side Deterministic Financial Preview (< 1ms recalculation on every slider/input change)
  const instantPreview = useMemo(() => {
    return computeInstantFinancials(marginCapital);
  }, [marginCapital]);

  // Silent background fetch of districts when state changes
  useEffect(() => {
    if (!selectedState) {
      setAiDistricts([]);
      return;
    }

    ApiClient.fetchDistricts(selectedState)
      .then((districts) => {
        setAiDistricts(districts);
      })
      .catch((err) => console.error(err));
  }, [selectedState]);

  // Silent background fetch of talukas when district changes
  useEffect(() => {
    if (!selectedState || !selectedDistrict) {
      setAiTalukas([]);
      return;
    }

    ApiClient.fetchTalukas(selectedState, selectedDistrict)
      .then((talukas) => {
        setAiTalukas(talukas);
      })
      .catch((err) => console.error(err));
  }, [selectedState, selectedDistrict]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalTaluka = selectedTaluka === "OTHER" ? customTaluka : selectedTaluka;

    if (!selectedState || !selectedDistrict || !village || marginCapital < 10000) {
      alert("Please select State, District, enter Village/Town, and specify a minimum margin capital of ₹10,000.");
      return;
    }

    if (!selectedMainCategory) {
      alert("Please select a Main Business Category.");
      return;
    }

    if (!selectedSubCategory) {
      alert("Please select a Sub-Category for your enterprise.");
      return;
    }

    const finalSubCategory = selectedSubCategory === "OTHER" ? customSubCategory.trim() : selectedSubCategory;

    if (selectedSubCategory === "OTHER" && !finalSubCategory) {
      alert("Please enter your specific custom enterprise idea.");
      return;
    }

    onSubmitAnalysis({
      location: {
        village,
        block: finalTaluka || village,
        district: selectedDistrict,
        state: selectedState
      },
      businessCategory: selectedMainCategory,
      subCategory: finalSubCategory,
      marginCapital,
      language,
      userExperience
    });
  };

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8">
      
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          {t("backToOverview")}
        </button>
        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          {t("step1FormBadge")}
        </span>
      </div>

      <div className="text-center max-w-xl mx-auto space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
          {t("formTitle")}
        </h1>
        <p className="text-xs text-slate-500">
          {t("formSub")}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* SECTION 1: CASCADING ALL-INDIA GEOGRAPHIC LOCATION */}
        <div className="white-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <h2 className="text-base font-bold text-slate-900 font-outfit">{t("locationHeading")}</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* 1. Searchable State Dropdown */}
            <SearchableSelect
              label={t("stateLabel")}
              required
              placeholder="Select State..."
              value={selectedState}
              options={allStatesList}
              onChange={(val) => {
                setSelectedState(val);
                setSelectedDistrict("");
                setSelectedTaluka("");
                setCustomTaluka("");
              }}
            />

            {/* 2. Searchable District Dropdown */}
            <SearchableSelect
              label={t("districtLabel")}
              required
              disabled={!selectedState}
              placeholder={selectedState ? "Select District..." : "Select State first"}
              value={selectedDistrict}
              options={combinedDistricts}
              onChange={(val) => {
                setSelectedDistrict(val);
                setSelectedTaluka("");
                setCustomTaluka("");
              }}
            />

            {/* 3. Searchable Taluka / Block Dropdown */}
            <SearchableSelect
              label={t("blockTalukaLabel")}
              disabled={!selectedDistrict}
              placeholder={selectedDistrict ? "Select Taluka / Block..." : "Select District first"}
              value={selectedTaluka}
              options={combinedTalukas}
              allowCustomInput
              customInputOptionLabel="Other (Type custom taluka)"
              onChange={(val) => setSelectedTaluka(val)}
            />

            {/* Custom Taluka Input if "OTHER" is selected */}
            {selectedTaluka === "OTHER" && (
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">{t("enterCustomTaluka")}</label>
                <input
                  type="text"
                  required
                  value={customTaluka}
                  onChange={(e) => setCustomTaluka(e.target.value)}
                  placeholder="e.g. Custom Block Name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                />
              </div>
            )}

            {/* 4. Village / Town Input with Voice Dictation */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                {t("villageLabel")} <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  required
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  placeholder="e.g. Village / Gram Panchayat / Town Name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all pr-12"
                />
                <VoiceDictationButton
                  onSpeechResult={(text) => setVillage(text)}
                  className="absolute right-1"
                />
              </div>
            </div>

          </div>
        </div>

        {/* SECTION 2: TWO-TIER CASCADING BUSINESS CATEGORY & SUB-CATEGORY */}
        <div className="white-card p-6 sm:p-8 space-y-6">
          
          {/* Main Category Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-emerald-600" />
              <h2 className="text-base font-bold text-slate-900 font-outfit">
                {t("step1SectorTitle")} <span className="text-red-500">*</span>
              </h2>
            </div>
            <span className="text-[11px] font-semibold text-slate-500">
              {t("sectorCountBadge")}
            </span>
          </div>

          {/* 1. Main Category Grid (12 Cards - No Default Selection!) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {BUSINESS_CATEGORIES.map((catGroup) => {
              const isSelected = selectedMainCategory === catGroup.name;
              return (
                <button
                  key={catGroup.id}
                  type="button"
                  onClick={() => handleMainCategoryChange(catGroup.name)}
                  className={`p-3.5 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                    isSelected
                      ? "bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-500/30 font-bold shadow-sm"
                      : "bg-slate-50/80 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300 font-medium"
                  }`}
                >
                  <span className="text-xl mb-1">{catGroup.icon}</span>
                  <div>
                    <span className="block text-xs font-bold leading-tight">{t(catGroup.name) || catGroup.name}</span>
                    <span className="block text-[10px] text-slate-400 mt-1">
                      {catGroup.id === "other_enterprise" ? (language === "hi" ? "कस्टम इनपुट" : "Direct Custom Input") : `${catGroup.subCategories.length} Sub-Categories`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 2. Sub-Category Dynamic Selection Area */}
          {selectedMainCategory ? (
            <div className="pt-4 border-t border-slate-100 space-y-4 animate-in fade-in-50 duration-200">
              
              {/* If "Other Enterprise" is selected -> Directly show Custom Input */}
              {isOtherMainCategory ? (
                <div className="space-y-1.5 animate-in fade-in-50 duration-150">
                  <label className="block text-xs font-semibold text-slate-700">
                    {t("enterCustomEnterpriseIdea")} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      required
                      value={customSubCategory}
                      onChange={(e) => setCustomSubCategory(e.target.value)}
                      placeholder="e.g. Goat Breeding & Vermicompost, Solar Water Pump Repair, Mushroom Cultivation"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-500 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all pr-12 bg-emerald-50/30"
                    />
                    <VoiceDictationButton
                      onSpeechResult={(text) => setCustomSubCategory(text)}
                      className="absolute right-1"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-emerald-600" />
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      {t("step2SubCatTitle")} <span className="text-emerald-700 font-bold">{selectedMainCategory}</span> <span className="text-red-500">*</span>
                    </h3>
                  </div>

                  {/* Sub-Category Card Chips */}
                  <div className="flex flex-wrap items-center gap-2">
                    {activeMainGroup?.subCategories.map((subName) => {
                      const isSubSelected = selectedSubCategory === subName;
                      return (
                        <button
                          key={subName}
                          type="button"
                          onClick={() => {
                            setSelectedSubCategory(subName);
                            setCustomSubCategory("");
                          }}
                          className={`px-3.5 py-2 rounded-xl text-xs transition-all ${
                            isSubSelected
                              ? "bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/20"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold"
                          }`}
                        >
                          {t(subName) || subName}
                        </button>
                      );
                    })}

                    {/* Sub-category "Other (Type custom)" button */}
                    <button
                      type="button"
                      onClick={() => setSelectedSubCategory("OTHER")}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                        selectedSubCategory === "OTHER"
                          ? "bg-amber-500 text-white border-amber-600 shadow-md shadow-amber-500/20"
                          : "bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100"
                      }`}
                    >
                      {t("otherCustomSubCatBtn")}
                    </button>
                  </div>

                  {/* Custom Sub-Category Text Input with Voice Dictation */}
                  {selectedSubCategory === "OTHER" && (
                    <div className="pt-2 space-y-1.5 animate-in fade-in-50 duration-150">
                      <label className="block text-xs font-semibold text-slate-700">
                        {t("enterCustomSubCatIdea")} <span className="text-red-500">*</span>
                      </label>
                      <div className="relative flex items-center">
                        <input
                          type="text"
                          required
                          value={customSubCategory}
                          onChange={(e) => setCustomSubCategory(e.target.value)}
                          placeholder="e.g. Goat Breeding & Vermicompost, Solar Water Pump Repair, Mushroom Cultivation"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-amber-500 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all pr-12 bg-amber-50/30"
                        />
                        <VoiceDictationButton
                          onSpeechResult={(text) => setCustomSubCategory(text)}
                          className="absolute right-1"
                        />
                      </div>
                    </div>
                  )}
                </>
              )}

            </div>
          ) : (
            <div className="p-4 bg-slate-50 rounded-xl text-center text-xs text-slate-400 font-medium border border-dashed border-slate-200">
              {t("selectMainCategoryFirstNotice")}
            </div>
          )}

          {/* Entrepreneur Experience / Optional Notes */}
          <div className="pt-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">{t("additionalContextOptional")}</label>
            <input
              type="text"
              value={userExperience}
              onChange={(e) => setUserExperience(e.target.value)}
              placeholder="e.g. 2 years experience in cattle rearing, access to 2 acres green fodder"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
            />
          </div>

        </div>

        {/* SECTION 3: AVAILABLE MARGIN CAPITAL (10% CONTRIBUTION) */}
        <div className="white-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
            <Coins className="w-5 h-5 text-amber-600" />
            <h2 className="text-base font-bold text-slate-900 font-outfit">{t("marginCapitalLabel")}</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-lg font-extrabold text-slate-400">₹</span>
              <input
                type="number"
                min="10000"
                max="5000000"
                step="5000"
                required
                value={marginCapital || ""}
                onChange={(e) => {
                  const val = e.target.value ? Number(e.target.value) : 0;
                  setMarginCapital(val);
                }}
                className="w-full px-4 py-3 rounded-xl border-2 border-amber-400 text-lg font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
              />
            </div>

            {/* Quick Capital Select Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-slate-400 font-medium mr-1">{t("quickSelectLabel")}</span>
              {[25000, 50000, 100000, 250000, 500000, 750000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setMarginCapital(amt)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    marginCapital === amt
                      ? "bg-amber-500 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  ₹{(amt / 1000).toLocaleString()}k
                </button>
              ))}
            </div>

            {/* Margin Capital Range Slider */}
            <div className="pt-2 space-y-1">
              <input
                type="range"
                min="10000"
                max="1000000"
                step="10000"
                value={marginCapital || 10000}
                onChange={(e) => setMarginCapital(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>Min: ₹10,000</span>
                <span>₹1.00 Lakh</span>
                <span>₹5.00 Lakh</span>
                <span>Max: ₹10.00 Lakh</span>
              </div>
            </div>
          </div>

          {/* INSTANT FINANCIAL PREVIEW BOX (ALWAYS DISPLAYED & RECALCULATED INSTANTLY IN < 1MS) */}
          <div className="mt-6 bg-gradient-to-br from-emerald-50/90 via-white to-slate-50 border-2 border-emerald-500/30 rounded-2xl p-5 sm:p-6 space-y-4 shadow-md shadow-emerald-600/5 text-slate-900">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-100">
              <div className="flex items-center gap-2 text-emerald-800 text-xs font-extrabold uppercase tracking-wider">
                <Zap className="w-4 h-4 fill-emerald-600 text-emerald-600" />
                <span>{t("instantPreviewHeading")}</span>
              </div>
              <span className="text-[10px] text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-200 font-bold">
                {t("deterministicEngineBadge")}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <div>
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("projectCost")}</span>
                <span className="text-sm sm:text-base font-extrabold text-amber-700">
                  ₹{instantPreview.projectCost.toLocaleString("en-IN")}
                </span>
              </div>

              <div>
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("eligibleLoan")}</span>
                <span className="text-sm sm:text-base font-extrabold text-emerald-700">
                  ₹{instantPreview.loanAmount.toLocaleString("en-IN")}
                </span>
              </div>

              <div>
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("matchedScheme")}</span>
                <span className="text-xs font-bold text-slate-800 leading-tight block">
                  {instantPreview.schemeName} ({instantPreview.interestRate}%)
                </span>
              </div>

              <div>
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("estimatedEmi")}</span>
                <span className="text-sm sm:text-base font-extrabold text-slate-900">
                  ₹{instantPreview.monthlyEmi.toLocaleString("en-IN")} <span className="text-[10px] font-normal text-slate-400">/ mo</span>
                </span>
              </div>
            </div>

            {/* Scheme Moratorium Grace Period Disclaimer */}
            <div className="pt-2 text-[11px] text-slate-600 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
              <span>
                {language === "hi" ? `मोरेटोरियम: मूलधन भुगतान शुरू होने से पहले ${instantPreview.moratoriumMonths} महीने की छूट अवधि शामिल है।` : `Moratorium: ${instantPreview.moratoriumMonths} Months grace period included before principal payments start.`}
              </span>
            </div>

            {/* PROMINENT GOVERNMENT SCHEME CAP WARNING DISCLAIMER BADGE */}
            {instantPreview.isCapped && (
              <div className="mt-3 bg-amber-50 border border-amber-300 rounded-xl p-3 flex items-start gap-2 text-amber-900 text-xs animate-in fade-in-50 duration-150">
                <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-amber-900 block">{t("cappedNoticeTitle")}</span>
                  <p className="text-[11px] leading-relaxed text-amber-800">
                    {instantPreview.capDisclaimer}
                  </p>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* SUBMIT BUTTON */}
        <div className="text-center pt-2">
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-emerald-600 text-white font-extrabold text-sm hover:bg-emerald-700 shadow-xl shadow-emerald-600/30 transition-all transform hover:-translate-y-0.5 font-outfit"
          >
            <span>{t("generateReportBtn")}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </form>

    </div>
  );
};
