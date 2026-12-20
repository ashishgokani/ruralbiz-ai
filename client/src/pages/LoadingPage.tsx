import React, { useEffect, useState } from "react";
import { Radar, CheckCircle2, Loader2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export const LoadingPage: React.FC = () => {
  const { t } = useLanguage();
  const [stage, setStage] = useState(1);

  useEffect(() => {
    const timer1 = setTimeout(() => setStage(2), 1200);
    const timer2 = setTimeout(() => setStage(3), 2500);
    const timer3 = setTimeout(() => setStage(4), 4000);
    const timer4 = setTimeout(() => setStage(5), 5500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center py-12">
      <div className="white-card p-8 sm:p-12 max-w-lg w-full text-center space-y-8 shadow-xl">
        
        {/* Radar Scanner Graphic */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-emerald-100 animate-ping opacity-75"></div>
          <div className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-600/30">
            <Radar className="w-10 h-10 animate-spin" style={{ animationDuration: '4s' }} />
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-outfit">
            {t("loadingTitle")}
          </h2>
          <p className="text-xs text-slate-500">
            {t("loadingSub")}
          </p>
        </div>

        {/* Step-by-Step Progress Checklist */}
        <div className="space-y-3 text-left max-w-sm mx-auto bg-slate-50 p-4 rounded-xl border border-slate-200/80">
          
          <div className="flex items-center gap-3 text-xs">
            {stage >= 1 ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            ) : (
              <Loader2 className="w-4 h-4 text-slate-400 animate-spin flex-shrink-0" />
            )}
            <span className={stage >= 1 ? "font-semibold text-slate-800" : "text-slate-400"}>
              {t("loadingStep1")}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            {stage >= 2 ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            ) : (
              <Loader2 className="w-4 h-4 text-slate-400 animate-spin flex-shrink-0" />
            )}
            <span className={stage >= 2 ? "font-semibold text-slate-800" : "text-slate-400"}>
              {t("loadingStep2")}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            {stage >= 3 ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            ) : (
              <Loader2 className="w-4 h-4 text-slate-400 animate-spin flex-shrink-0" />
            )}
            <span className={stage >= 3 ? "font-semibold text-slate-800" : "text-slate-400"}>
              {t("loadingStep3")}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            {stage >= 4 ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            ) : (
              <Loader2 className="w-4 h-4 text-slate-400 animate-spin flex-shrink-0" />
            )}
            <span className={stage >= 4 ? "font-semibold text-slate-800" : "text-slate-400"}>
              {t("loadingStep4")}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            {stage >= 5 ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            ) : (
              <Loader2 className="w-4 h-4 text-slate-400 animate-spin flex-shrink-0" />
            )}
            <span className={stage >= 5 ? "font-semibold text-slate-800" : "text-slate-400"}>
              {t("loadingStep5")}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};
