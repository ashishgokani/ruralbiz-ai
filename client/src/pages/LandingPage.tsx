import React from "react";
import { Sprout, MapPin, Calculator, Bot, ArrowRight, ShieldCheck, CheckCircle2, TrendingUp, Users } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface LandingPageProps {
  onStartAnalysis: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartAnalysis }) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-16 py-6">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-emerald-50/30 rounded-3xl border border-slate-200/80 p-8 sm:p-14 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-6">
          <Sprout className="w-4 h-4 text-emerald-600" />
          <span>{t("institutionalAdvisoryPill")}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-outfit tracking-tight max-w-4xl mx-auto leading-tight mb-6">
          {t("heroHeading")}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
          {t("heroSubheading")}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onStartAnalysis}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 shadow-lg shadow-emerald-600/25 transition-all transform hover:-translate-y-0.5"
          >
            <span>{t("startAnalysis")}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Feature Pill Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mt-12 pt-8 border-t border-slate-200/60 text-left">
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span className="text-[11px] sm:text-xs font-medium text-slate-700 whitespace-nowrap">{t("pill10Margin")}</span>
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span className="text-[11px] sm:text-xs font-medium text-slate-700 whitespace-nowrap">{t("pill90Loan")}</span>
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span className="text-[11px] sm:text-xs font-medium text-slate-700 whitespace-nowrap">{t("pillGoogleGrounded")}</span>
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span className="text-[11px] sm:text-xs font-medium text-slate-700 whitespace-nowrap">{t("pillMultilingualVoice")}</span>
          </div>
        </div>
      </section>

      {/* Scheme Snapshot Cards */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 font-outfit">{t("govSchemesTitle")}</h2>
          <p className="text-xs text-slate-500 mt-1">{t("govSchemesSub")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Micro Finance Card */}
          <div className="white-card p-6 border-l-4 border-l-emerald-500 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                {t("microFinanceScheme")}
              </span>
              <span className="text-xs text-slate-400 font-medium">{t("projectCostSmall")}</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{t("smallEnterpriseUnits")}</h3>
              <p className="text-xs text-slate-500 mt-1">
                {t("microFinanceDesc")}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center">
              <div className="bg-slate-50 p-2 rounded-xl">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("interestRateLabel")}</span>
                <span className="text-xs font-bold text-emerald-700">6.5% p.a.</span>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("tenureLabel")}</span>
                <span className="text-xs font-bold text-slate-800">3 Years</span>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("moratoriumLabel")}</span>
                <span className="text-xs font-bold text-amber-700">3 Months</span>
              </div>
            </div>
          </div>

          {/* Term Loan Card */}
          <div className="white-card p-6 border-l-4 border-l-amber-500 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                {t("termLoanScheme")}
              </span>
              <span className="text-xs text-slate-400 font-medium">{t("projectCostLarge")}</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{t("largerProjects")}</h3>
              <p className="text-xs text-slate-500 mt-1">
                {t("termLoanDesc")}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center">
              <div className="bg-slate-50 p-2 rounded-xl">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("interestRateLabel")}</span>
                <span className="text-xs font-bold text-emerald-700">8.0% p.a.</span>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("tenureLabel")}</span>
                <span className="text-xs font-bold text-slate-800">7 Years</span>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">{t("moratoriumLabel")}</span>
                <span className="text-xs font-bold text-amber-700">6 Months</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3 Core Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="white-card p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">{t("pillar1Title")}</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            {t("pillar1Desc")}
          </p>
        </div>

        <div className="white-card p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">{t("pillar2Title")}</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            {t("pillar2Desc")}
          </p>
        </div>

        <div className="white-card p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">{t("pillar3Title")}</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            {t("pillar3Desc")}
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6">
        <h2 className="text-2xl sm:text-3xl font-bold font-outfit">{t("readyCtaTitle")}</h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          {t("readyCtaSub")}
        </p>
        <button
          onClick={onStartAnalysis}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-emerald-500 text-white font-bold text-sm hover:bg-emerald-600 shadow-lg shadow-emerald-500/30 transition-all"
        >
          <span>{t("startFreeAnalysis")}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

    </div>
  );
};
