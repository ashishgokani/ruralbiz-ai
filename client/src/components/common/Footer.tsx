import React from "react";
import { Sprout, ShieldCheck, HeartHandshake } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-slate-900 font-outfit">RuralBiz AI</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-md">
              An institutional-grade, evidence-aware business advisory and financial structuring platform specifically designed to empower rural micro-entrepreneurs across Gram Panchayats in India.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Government Schemes</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Micro Finance Scheme (Up to ₹1.40L)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Term Loan Scheme (Up to ₹50.00L)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <HeartHandshake className="w-3.5 h-3.5 text-amber-600" />
                <span>10% Margin Money Capital Linking</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Grounding Intelligence</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>Google Maps Grounded Competitors</li>
              <li>Google Search Grounded Regional Pricing</li>
              <li>Web Speech Multilingual STT & TTS</li>
              <li>Deterministic Debt Service Simulator</li>
            </ul>
          </div>

        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
          <p>© 2026 RuralBiz AI. Developed for MSU Hackathon 2026 Virtual.</p>
          <p className="mt-2 sm:mt-0 font-medium text-slate-500">
            Bridging Grassroots Entrepreneurship & Financial Empowerment
          </p>
        </div>
      </div>
    </footer>
  );
};
