import React from "react";
import { Sprout, Globe } from "lucide-react";
import { useLanguage, LANGUAGES, LanguageCode } from "../../context/LanguageContext";

interface HeaderProps {
  activeTab?: string;
  onNavigate?: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab = "landing", onNavigate }) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between relative">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate?.("landing")}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-700 to-emerald-500 flex items-center justify-center shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold text-slate-900 font-outfit tracking-tight">
              RuralBiz <span className="text-emerald-600">AI</span>
            </span>
            <span className="hidden sm:block text-[10px] uppercase font-semibold tracking-wider text-slate-400">
              {t("tagline")}
            </span>
          </div>
        </div>

        {/* Navigation Tabs (Centered between left logo & right controls) */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/60 md:absolute md:left-1/2 md:-translate-x-1/2">
          <button
            onClick={() => onNavigate?.("landing")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "landing"
                ? "bg-white text-slate-900 shadow-sm font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {t("navOverview")}
          </button>
          <button
            onClick={() => onNavigate?.("analyze")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "analyze" || activeTab === "dashboard"
                ? "bg-white text-emerald-700 shadow-sm font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {t("navFeasibility")}
          </button>
        </nav>

        {/* Right Section: Language Switcher & CTA */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center bg-slate-100/80 hover:bg-slate-100 border border-slate-200/80 rounded-xl px-2.5 py-1.5 transition-colors max-w-[135px] sm:max-w-[150px]">
            <Globe className="w-3.5 h-3.5 text-emerald-600 mr-1.5 flex-shrink-0" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer w-full truncate pr-1"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code} className="text-slate-900 bg-white font-medium">
                  {lang.nativeName === lang.name ? lang.name : `${lang.nativeName} (${lang.name})`}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => onNavigate?.("analyze")}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 shadow-sm shadow-emerald-600/20 transition-all whitespace-nowrap"
          >
            {t("startAnalysis")}
          </button>
        </div>

      </div>
    </header>
  );
};
