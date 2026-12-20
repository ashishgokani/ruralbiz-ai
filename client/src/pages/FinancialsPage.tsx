import React from "react";
import { ArrowLeft, ShieldCheck, PieChart, Table } from "lucide-react";
import { FinancialData } from "../types/analysis";

interface FinancialsPageProps {
  financialData?: FinancialData;
  onBack: () => void;
}

export const FinancialsPage: React.FC<FinancialsPageProps> = ({ financialData, onBack }) => {
  if (!financialData) {
    return (
      <div className="py-12 text-center space-y-4 max-w-md mx-auto">
        <h2 className="text-xl font-bold text-slate-900">No Financial Data Available</h2>
        <p className="text-xs text-slate-500">Please generate a business feasibility report first.</p>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold"
        >
          Return to Overview
        </button>
      </div>
    );
  }

  const { scheme, amortizationSchedule, workingCapitalBreakdown, repayment, marginCapital, projectCost, loanAmount } = financialData;

  return (
    <div className="py-6 space-y-8 max-w-6xl mx-auto">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>
        <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
          Amortization & Working Capital Schedule
        </span>
      </div>

      <div className="space-y-2 text-center max-w-xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
          Loan Repayment & Amortization
        </h1>
        <p className="text-xs text-slate-500">
          Detailed breakdown factoring in the mandatory moratorium grace period and Working Capital distribution.
        </p>
      </div>

      {/* Moratorium Grace Period Highlight Banner */}
      <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-6 rounded-2xl shadow-md space-y-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-amber-100" />
          <h3 className="text-base font-bold font-outfit">
            Moratorium Phase Active: Months 1 to {scheme.moratoriumMonths}
          </h3>
        </div>
        <p className="text-xs text-amber-50 leading-relaxed max-w-2xl">
          During the initial {scheme.moratoriumMonths}-month moratorium period under the <strong>{scheme.name}</strong>, principal repayment is <strong>₹0</strong>. Your monthly interest payment is only <strong>₹{repayment.moratoriumMonthlyInterest.toLocaleString("en-IN")}</strong>. Regular principal + interest EMI of <strong>₹{repayment.monthlyEmi.toLocaleString("en-IN")}</strong> commences in Month {scheme.moratoriumMonths + 1}.
        </p>
      </div>

      {/* Working Capital Breakdown */}
      <div className="white-card p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <PieChart className="w-5 h-5 text-emerald-600" />
          <h3 className="text-base font-bold text-slate-900 font-outfit">Project Cost & Working Capital Allocation</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="block text-[10px] text-slate-400 font-semibold uppercase">Raw Materials (50%)</span>
            <span className="text-sm font-extrabold text-slate-900">₹{workingCapitalBreakdown.rawMaterials.toLocaleString("en-IN")}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="block text-[10px] text-slate-400 font-semibold uppercase">Machinery (30%)</span>
            <span className="text-sm font-extrabold text-slate-900">₹{workingCapitalBreakdown.machineryEquipment.toLocaleString("en-IN")}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="block text-[10px] text-slate-400 font-semibold uppercase">Utilities/Transport (10%)</span>
            <span className="text-sm font-extrabold text-slate-900">₹{workingCapitalBreakdown.utilitiesTransport.toLocaleString("en-IN")}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="block text-[10px] text-slate-400 font-semibold uppercase">Emergency Buffer (10%)</span>
            <span className="text-sm font-extrabold text-slate-900">₹{workingCapitalBreakdown.emergencyBuffer.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>

      {/* Full Month-by-Month Amortization Schedule Table */}
      <div className="white-card p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Table className="w-5 h-5 text-emerald-600" />
          <h3 className="text-base font-bold text-slate-900 font-outfit">Month-by-Month Schedule ({amortizationSchedule.length} Months)</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-600 uppercase font-semibold border-b border-slate-200">
                <th className="py-2.5 px-3">Month</th>
                <th className="py-2.5 px-3">Phase</th>
                <th className="py-2.5 px-3">Opening Balance</th>
                <th className="py-2.5 px-3">Principal Paid</th>
                <th className="py-2.5 px-3">Interest Paid</th>
                <th className="py-2.5 px-3">Total Payment</th>
                <th className="py-2.5 px-3">Closing Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {amortizationSchedule.slice(0, 36).map((row) => (
                <tr key={row.month} className={row.isMoratorium ? "bg-amber-50/50" : "hover:bg-slate-50"}>
                  <td className="py-2 px-3 font-bold text-slate-900">Month {row.month}</td>
                  <td className="py-2 px-3">
                    {row.isMoratorium ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-200 text-amber-800">Moratorium</span>
                    ) : (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">Repayment</span>
                    )}
                  </td>
                  <td className="py-2 px-3">₹{row.openingBalance.toLocaleString("en-IN")}</td>
                  <td className="py-2 px-3 font-semibold text-emerald-700">₹{row.principalPaid.toLocaleString("en-IN")}</td>
                  <td className="py-2 px-3 text-slate-500">₹{row.interestPaid.toLocaleString("en-IN")}</td>
                  <td className="py-2 px-3 font-bold text-slate-900">₹{row.totalPayment.toLocaleString("en-IN")}</td>
                  <td className="py-2 px-3">₹{row.closingBalance.toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {amortizationSchedule.length > 36 && (
          <p className="text-[11px] text-slate-400 text-center italic">
            Displaying initial 36 months of {amortizationSchedule.length}-month tenure.
          </p>
        )}
      </div>

    </div>
  );
};
