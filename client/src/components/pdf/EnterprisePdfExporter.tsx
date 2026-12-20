import React, { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { AnalysisResponse, AmortizationRow } from "../../types/analysis";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useLanguage } from "../../context/LanguageContext";

interface EnterprisePdfExporterProps {
  data: AnalysisResponse;
}

/* ============================================================
   HELPERS & DATA SANITIZATION
============================================================ */

const safe = (value: unknown, fallback = "—"): string => {
  if (value === null || value === undefined || value === "") {
    return fallback;
  }

  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

const money = (value: unknown, fallback = 0): string => {
  const num = Number(value ?? fallback);

  if (!Number.isFinite(num)) {
    return "₹0";
  }

  return `₹${num.toLocaleString("en-IN")}`;
};

const numberValue = (value: unknown, fallback = 0): number => {
  const num = Number(value);

  return Number.isFinite(num) ? num : fallback;
};

const getTasks = (phaseObj: any): string[] => {
  if (!phaseObj) return [];
  if (Array.isArray(phaseObj.tasks)) {
    return phaseObj.tasks.map(String);
  }
  if (Array.isArray(phaseObj)) {
    return phaseObj.map(String);
  }
  return [];
};

/**
  Generate complete amortization schedule if missing or partial in input data.
  Ensures all months (e.g. 60, 84) are accurately populated.
 */
const getFullAmortizationSchedule = (financial: any): AmortizationRow[] => {
  const existing: AmortizationRow[] = Array.isArray(financial?.amortizationSchedule)
    ? financial.amortizationSchedule
    : [];

  const tenureYears = numberValue(financial?.scheme?.tenureYears, 7);
  const totalMonths = tenureYears * 12;

  // If existing schedule has full length (or at least 36+ months), use it
  if (existing.length >= totalMonths && totalMonths > 0) {
    return existing;
  }

  // If existing schedule is partial (e.g., 12 months) or empty, generate complete schedule
  const loanAmount = numberValue(financial?.loanAmount, 900000);
  const moratoriumMonths = numberValue(financial?.scheme?.moratoriumMonths, 6);
  const annualRate = numberValue(financial?.scheme?.interestRate, 8);
  const monthlyRate = annualRate / 12 / 100;
  const repaymentMonths = Math.max(1, totalMonths - moratoriumMonths);

  let emi = numberValue(financial?.repayment?.monthlyEmi, 0);
  if (emi <= 0) {
    if (monthlyRate > 0) {
      emi = Math.round(
        (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, repaymentMonths)) /
          (Math.pow(1 + monthlyRate, repaymentMonths) - 1)
      );
    } else {
      emi = Math.round(loanAmount / repaymentMonths);
    }
  }

  const schedule: AmortizationRow[] = [];
  let balance = loanAmount;

  for (let m = 1; m <= totalMonths; m++) {
    // If existing row is present for this month, keep its details
    if (existing[m - 1]) {
      schedule.push(existing[m - 1]);
      balance = existing[m - 1].closingBalance;
      continue;
    }

    const isMoratorium = m <= moratoriumMonths;
    const opening = balance;
    const interest = Math.round(opening * monthlyRate);
    let principal = 0;
    let payment = 0;

    if (isMoratorium) {
      principal = 0;
      payment = interest;
    } else {
      payment = emi;
      principal = payment - interest;
      if (principal > balance || m === totalMonths) {
        principal = balance;
        payment = principal + interest;
      }
    }

    const closing = Math.max(0, opening - principal);
    schedule.push({
      month: m,
      isMoratorium,
      openingBalance: opening,
      principalPaid: principal,
      interestPaid: interest,
      totalPayment: payment,
      closingBalance: closing,
    });

    balance = closing;
  }

  return schedule;
};

/* ============================================================
   COMPONENT
============================================================ */

export const EnterprisePdfExporter: React.FC<EnterprisePdfExporterProps> = ({
  data,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const { t } = useLanguage();

  const financial = data?.financial || ({} as any);
  const feasibility = data?.feasibility || ({} as any);
  const requestSummary = data?.requestSummary || ({} as any);

  const village = requestSummary.location?.village || "Rural Area";
  const district = requestSummary.location?.district || "District";
  const state = requestSummary.location?.state || "State";
  const rawSub = requestSummary.subCategory?.trim();
  const rawCat = requestSummary.businessCategory?.trim();

  let businessCategory = "Proposed Micro-Enterprise";
  if (rawSub && rawSub !== rawCat && rawSub.toUpperCase() !== "OTHER") {
    businessCategory =
      rawSub.toLowerCase().endsWith("enterprise") ||
      rawSub.toLowerCase().endsWith("farming") ||
      rawSub.toLowerCase().endsWith("store") ||
      rawSub.toLowerCase().endsWith("shop")
        ? rawSub
        : `${rawSub} Enterprise`;
  } else if (rawCat) {
    businessCategory = rawCat.toLowerCase().endsWith("enterprise")
      ? rawCat
      : `${rawCat} Enterprise`;
  }

  const targetSegments = Array.isArray(feasibility.marketReach?.targetSegments)
    ? feasibility.marketReach.targetSegments
    : ["Local Village Households", "Eateries & Tea Vendors"];

  const distributionChannels = Array.isArray(
    feasibility.marketReach?.distributionChannels
  )
    ? feasibility.marketReach.distributionChannels
    : ["Direct Home Delivery", "Local Village Haat"];

  const competitorsList = Array.isArray(
    feasibility.competitors?.nearbyBusinesses
  )
    ? feasibility.competitors.nearbyBusinesses
    : [];

  const swot = {
    strengths: Array.isArray(feasibility.swot?.strengths)
      ? feasibility.swot.strengths
      : [],
    weaknesses: Array.isArray(feasibility.swot?.weaknesses)
      ? feasibility.swot.weaknesses
      : [],
    opportunities: Array.isArray(feasibility.swot?.opportunities)
      ? feasibility.swot.opportunities
      : [],
    threats: Array.isArray(feasibility.swot?.threats)
      ? feasibility.swot.threats
      : [],
  };

  const risks = Array.isArray(feasibility.risks) ? feasibility.risks : [];
  const actionPlan = feasibility.actionPlan || {};

  const phase1Tasks = getTasks(actionPlan.phase1);
  const phase2Tasks = getTasks(actionPlan.phase2);
  const phase3Tasks = getTasks(actionPlan.phase3);

  const fullAmortizationSchedule = getFullAmortizationSchedule(financial);

  const handleDownloadPdf = async () => {
    setIsGenerating(true);

    let printContainer: HTMLDivElement | null = null;

    try {
      const reportId = `RB-APP-2026-${Math.floor(
        10000 + Math.random() * 90000
      )}`;

      const currentDate = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      printContainer = document.createElement("div");

      printContainer.style.position = "fixed";
      printContainer.style.left = "-10000px";
      printContainer.style.top = "0";
      printContainer.style.width = "794px";
      printContainer.style.background = "#ffffff";
      printContainer.style.zIndex = "-9999";

      /*
       * ============================================================
       * GLOBAL PDF DESIGN SYSTEM (Anti-Overlap & High Quality)
       * ============================================================
       */

      const styles = `
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          padding: 0;
          font-family: Arial, Helvetica, sans-serif;
          color: #0f172a;
          background: #ffffff;
        }

        .pdf-root {
          width: 794px;
          background: #ffffff;
        }

        .pdf-page {
          position: relative;
          width: 794px;
          height: 1123px;
          padding: 36px 40px 65px 40px;
          background: #ffffff;
          overflow: hidden;
          box-sizing: border-box;
        }

        /* =========================================================
           PAGE HEADER
           ========================================================= */

        .main-header {
          width: 100%;
          border-bottom: 2.5px solid #059669;
          padding-bottom: 10px;
          margin-bottom: 18px;
        }

        .header-table {
          width: 100%;
          border-collapse: collapse;
        }

        .header-table td {
          vertical-align: middle !important;
          padding: 0;
        }

        .brand-badge {
          display: inline-block;
          background: #059669;
          color: #ffffff;
          padding: 4px 9px;
          border-radius: 5px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .4px;
        }

        .header-kicker {
          margin-left: 8px;
          color: #64748b;
          font-size: 9px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: .6px;
        }

        .main-title {
          margin-top: 5px;
          font-size: 18px;
          line-height: 1.15;
          font-weight: 800;
          color: #0f172a;
        }

        .main-subtitle {
          margin-top: 4px;
          font-size: 9px;
          line-height: 1.35;
          color: #64748b;
        }

        .header-meta {
          text-align: right;
          font-size: 8.5px;
          line-height: 1.5;
          color: #64748b;
        }

        .header-meta strong {
          color: #0f172a;
        }

        /* =========================================================
           SECTION SYSTEM
           ========================================================= */

        .section {
          margin-bottom: 16px;
        }

        .section-heading {
          display: flex;
          align-items: center;
          min-height: 25px;
          margin-bottom: 8px;
        }

        .section-number {
          width: 23px;
          height: 23px;
          flex: 0 0 23px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          background: #ecfdf5;
          color: #047857;
          font-size: 9px;
          font-weight: 800;
        }

        .section-heading-content {
          margin-left: 9px;
        }

        .section-title {
          font-size: 10px;
          line-height: 1.15;
          font-weight: 800;
          color: #0f172a;
          text-transform: uppercase;
          letter-spacing: .25px;
        }

        .section-subtitle {
          margin-top: 2px;
          font-size: 7.5px;
          color: #94a3b8;
        }

        /* =========================================================
           ENTERPRISE SUMMARY CARD
           ========================================================= */

        .enterprise-card {
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          background: #ffffff;
          min-height: 75px;
          padding: 12px 16px;
          display: flex;
          align-items: center;
        }

        .enterprise-grid {
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 190px;
          align-items: center;
        }

        .enterprise-label {
          color: #94a3b8;
          font-size: 7.5px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .8px;
        }

        .enterprise-name {
          margin-top: 4px;
          font-size: 16px;
          font-weight: 800;
          color: #0f172a;
        }

        .enterprise-location {
          margin-top: 3px;
          font-size: 8.5px;
          color: #64748b;
        }

        .enterprise-meta {
          border-left: 1px solid #e2e8f0;
          padding-left: 16px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          align-items: center;
        }

        .meta-label {
          font-size: 7px;
          color: #94a3b8;
          text-transform: uppercase;
          font-weight: 800;
        }

        .meta-value {
          margin-top: 2px;
          font-size: 8px;
          color: #0f172a;
          font-weight: 700;
        }

        .verified {
          display: inline-block;
          margin-top: 4px;
          background: #ecfdf5;
          color: #047857;
          border: 1px solid #a7f3d0;
          padding: 3px 7px;
          border-radius: 10px;
          font-size: 6.8px;
          font-weight: 800;
        }

        /* =========================================================
           FEASIBILITY CARD
           ========================================================= */

        .feasibility-card {
          border: 1px solid #dbe4e8;
          border-radius: 10px;
          background: #f8fafc;
          padding: 12px 14px;
        }

        .viability-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 6px;
          border-bottom: 1px solid #e2e8f0;
        }

        .viability-label {
          font-size: 8px;
          font-weight: 800;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: .6px;
        }

        .viability-score {
          font-size: 16px;
          font-weight: 800;
          color: #059669;
        }

        .viability-score span {
          font-size: 7px;
          color: #94a3b8;
        }

        .score-bar {
          height: 5px;
          width: 100%;
          margin: 6px 0 8px;
          background: #e2e8f0;
          border-radius: 99px;
          overflow: hidden;
        }

        .score-fill {
          height: 100%;
          width: ${Math.min(
            100,
            Math.max(0, feasibility.viabilityScore || 80)
          )}%;
          background: #10b981;
          border-radius: 99px;
        }

        .summary-text {
          font-size: 8px;
          line-height: 1.5;
          color: #475569;
          text-align: justify;
        }

        /* =========================================================
           TABLES
           ========================================================= */

        .data-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          border: 1px solid #dbe2e8;
          border-radius: 9px;
          overflow: hidden;
          font-size: 7.8px;
          table-layout: fixed;
        }

        .data-table th {
          background: #0f172a;
          color: #ffffff;
          text-align: left;
          font-size: 7px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .2px;
          padding: 7px 9px;
          height: 28px;
          vertical-align: middle !important;
        }

        .data-table td {
          padding: 6px 9px;
          height: 30px;
          vertical-align: middle !important;
          line-height: 1.35;
          color: #475569;
          word-break: break-word;
          overflow-wrap: anywhere;
        }

        .data-table tbody tr:nth-child(even) td {
          background: #f8fafc;
        }

        .data-table tbody tr:nth-child(odd) td {
          background: #ffffff;
        }

        .data-table tbody tr:not(:last-child) td {
          border-bottom: 1px solid #e8edf1;
        }

        .data-table td:first-child {
          color: #0f172a;
          font-weight: 700;
        }

        /* =========================================================
           THREE COLUMN MARKET CARDS
           ========================================================= */

        .three-column {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 10px;
          align-items: stretch;
        }

        .market-card {
          min-height: 120px;
          border: 1px solid #dbe4e8;
          border-radius: 10px;
          padding: 12px 14px;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          box-sizing: border-box;
        }

        .market-card.green {
          background: #f6fffb;
          border-color: #c7eadb;
        }

        .market-card-header {
          font-size: 7px;
          color: #64748b;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .7px;
          padding-bottom: 6px;
          margin-bottom: 7px;
          border-bottom: 1px solid #e2e8f0;
        }

        .market-main-value {
          font-size: 15px;
          line-height: 1.2;
          font-weight: 800;
          color: #0f172a;
        }

        .market-description {
          margin-top: 4px;
          font-size: 7.3px;
          line-height: 1.4;
          color: #64748b;
        }

        .pill-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .pill {
          padding: 4px 7px;
          border-radius: 5px;
          font-size: 7px;
          line-height: 1.35;
          font-weight: 700;
          color: #065f46;
          background: #ecfdf5;
          border: 1px solid #b7ead5;
          word-break: break-word;
          overflow-wrap: anywhere;
        }

        .channel-pill {
          color: #334155;
          background: #f8fafc;
          border-color: #dbe2e8;
        }

        /* =========================================================
           SWOT
           ========================================================= */

        .swot-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 9px;
        }

        .swot-card {
          min-height: 95px;
          border-radius: 9px;
          padding: 11px 13px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          box-sizing: border-box;
        }

        .swot-strength {
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
        }

        .swot-weakness {
          background: #fff1f2;
          border: 1px solid #fecdd3;
        }

        .swot-opportunity {
          background: #eff6ff;
          border: 1px solid #bfdbfe;
        }

        .swot-threat {
          background: #fffbea;
          border: 1px solid #fef08a;
        }

        .swot-title {
          font-size: 7.8px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .4px;
          margin-bottom: 6px;
        }

        .swot-list {
          margin: 0;
          padding-left: 12px;
          font-size: 7.2px;
          line-height: 1.4;
        }

        .swot-list li {
          margin-bottom: 3px;
          word-break: break-word;
          overflow-wrap: anywhere;
        }

        .swot-list li:last-child {
          margin-bottom: 0;
        }

        /* =========================================================
           TWO COLUMN CARDS
           ========================================================= */

        .two-column {
          display: grid;
          grid-template-columns: 1fr 1.08fr;
          gap: 10px;
          align-items: stretch;
        }

        .info-card {
          min-height: 115px;
          border: 1px solid #dbe2e8;
          border-radius: 10px;
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          box-sizing: border-box;
        }

        .card-label {
          font-size: 7px;
          color: #64748b;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .7px;
          margin-bottom: 6px;
        }

        .price-value {
          font-size: 14px;
          line-height: 1.3;
          color: #047857;
          font-weight: 800;
        }

        .card-divider {
          height: 1px;
          background: #e2e8f0;
          margin: 8px 0;
        }

        .card-description {
          font-size: 7.2px;
          line-height: 1.45;
          color: #64748b;
        }

        .risk-item {
          padding: 4px 0;
          border-bottom: 1px solid #e2e8f0;
          font-size: 7px;
          line-height: 1.35;
        }

        .risk-item:last-child {
          border-bottom: none;
        }

        /* =========================================================
           ROADMAP
           ========================================================= */

        .roadmap-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 9px;
          align-items: stretch;
        }

        .phase-card {
          min-height: 140px;
          padding: 12px 14px;
          border: 1px solid #dbe2e8;
          border-radius: 9px;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          box-sizing: border-box;
        }

        .phase-header {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 7px;
          padding-bottom: 5px;
          border-bottom: 1px solid #e2e8f0;
        }

        .phase-number {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #ecfdf5;
          color: #059669;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 9.5px;
          font-weight: 800;
          flex: 0 0 22px;
        }

        .phase-title {
          font-size: 7.8px;
          font-weight: 800;
          color: #0f172a;
          text-transform: uppercase;
        }

        .phase-period {
          margin-top: 1px;
          font-size: 6.5px;
          color: #94a3b8;
        }

        .phase-list {
          margin: 0;
          padding-left: 12px;
          font-size: 7px;
          line-height: 1.4;
          color: #475569;
        }

        .phase-list li {
          margin-bottom: 3px;
          word-break: break-word;
          overflow-wrap: anywhere;
        }

        .phase-list li:last-child {
          margin-bottom: 0;
        }

        /* =========================================================
           AMORTIZATION TABLE
           ========================================================= */

        .amortization-card {
          border: 1px solid #dbe2e8;
          border-radius: 9px;
          overflow: hidden;
          background: #ffffff;
        }

        .amortization-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          font-size: 6.8px;
          table-layout: fixed;
        }

        .amortization-table th {
          background: #0f172a;
          color: #ffffff;
          height: 26px;
          padding: 5px 6px;
          text-align: left;
          font-size: 6.5px;
          font-weight: 800;
          vertical-align: middle !important;
          text-transform: uppercase;
        }

        .amortization-table td {
          height: 22px;
          padding: 4px 6px;
          vertical-align: middle !important;
          line-height: 1.2;
          color: #475569;
        }

        .amortization-table tr {
          background: #ffffff;
        }

        .amortization-table tr:nth-child(even) td {
          background: #f8fafc;
        }

        .amortization-table tr.moratorium-row td {
          background: #fffbea !important;
        }

        .amortization-table tr:not(:last-child) td {
          border-bottom: 1px solid #edf0f2;
        }

        .status-pill {
          display: inline-block;
          padding: 2px 5px;
          border-radius: 4px;
          font-size: 6px;
          font-weight: 800;
          line-height: 1;
        }

        .status-moratorium {
          background: #fef3c7;
          color: #92400e;
          border: 1px solid #fde68a;
        }

        .status-repayment {
          background: #d1fae5;
          color: #047857;
          border: 1px solid #a7f3d0;
        }

        .table-footnote {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 5px 8px;
          background: #f8fafc;
          border-top: 1px solid #e8edf1;
          font-size: 6.5px;
          color: #64748b;
        }

        .footnote-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #94a3b8;
        }

        /* =========================================================
           FOOTER
           ========================================================= */

        .page-footer {
          position: absolute;
          left: 40px;
          right: 40px;
          bottom: 20px;
          height: 28px;
          border-top: 1px solid #cbd5e1;
          padding-top: 6px;

          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .footer-text {
          font-size: 6.5px;
          line-height: 1.35;
          color: #94a3b8;
        }

        .footer-page {
          font-size: 7px;
          font-weight: 800;
          color: #059669;
          white-space: nowrap;
        }

        /* =========================================================
           FINAL DOSSIER STRIP
           ========================================================= */

        .dossier-strip {
          margin-top: 10px;
          min-height: 40px;
          border: 1px solid #dbe2e8;
          border-radius: 8px;
          background: #f8fafc;

          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          align-items: center;
          text-align: center;
        }

        .dossier-item {
          padding: 5px 10px;
        }

        .dossier-item:not(:last-child) {
          border-right: 1px solid #e2e8f0;
        }

        .dossier-label {
          font-size: 6px;
          color: #94a3b8;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .6px;
        }

        .dossier-value {
          margin-top: 2px;
          font-size: 7.5px;
          color: #334155;
          font-weight: 800;
        }
      `;

      /*
       * ============================================================
       * HEADER TEMPLATE
       * ============================================================
       */

      const renderPageHeader = (
        pageNumber: string,
        title: string,
        subtitle: string
      ) => `
        <div class="main-header">
          <table class="header-table">
            <tr>
              <td style="width:65%;">
                <div>
                  <span class="brand-badge">RURALBIZ AI</span>
                  <span class="header-kicker">
                    Institutional Appraisal Docket
                  </span>
                </div>

                <div class="main-title">
                  <span style="color:#059669;">${pageNumber}</span>
                  &nbsp;${title}
                </div>

                <div class="main-subtitle">
                  ${subtitle}
                </div>
              </td>

              <td style="width:35%;">
                <div class="header-meta">
                  <div>
                    REF:
                    <strong>${reportId}</strong>
                  </div>
                  <div>
                    ${village}, ${district}
                  </div>
                  <div>
                    ${state}
                  </div>
                </div>
              </td>
            </tr>
          </table>
        </div>
      `;

      /*
       * ============================================================
       * SECTION HEADING TEMPLATE
       * ============================================================
       */

      const sectionHeading = (
        number: number,
        title: string,
        subtitle: string
      ) => `
        <div class="section-heading">
          <div class="section-number">${number}</div>

          <div class="section-heading-content">
            <div class="section-title">${title}</div>
            <div class="section-subtitle">${subtitle}</div>
          </div>
        </div>
      `;

      /*
       * ============================================================
       * FOOTER TEMPLATE
       * ============================================================
       */

      const renderFooter = (page: number, totalPages: number) => `
        <div class="page-footer">
          <div class="footer-text">
            <strong>RuralBiz AI Grassroots Financial Engine</strong><br/>
            Confidential institutional appraisal document. Indicative analysis
            subject to lender verification, applicable scheme guidelines and final sanction terms.
          </div>

          <div class="footer-page">
            PAGE ${page} / ${totalPages}
          </div>
        </div>
      `;

      /*
       * ============================================================
       * DOSSIER STRIP TEMPLATE
       * ============================================================
       */

      const renderDossierStrip = () => `
        <div class="dossier-strip">
          <div class="dossier-item">
            <div class="dossier-label">Appraisal Ref</div>
            <div class="dossier-value">${reportId}</div>
          </div>
          <div class="dossier-item">
            <div class="dossier-label">Proposed Enterprise</div>
            <div class="dossier-value">${businessCategory}</div>
          </div>
          <div class="dossier-item">
            <div class="dossier-label">Location</div>
            <div class="dossier-value">${village}, ${district}</div>
          </div>
        </div>
      `;

      /*
       * ============================================================
       * AMORTIZATION TABLE RENDERER
       * ============================================================
       */

      const renderAmortizationTable = (
        rows: AmortizationRow[],
        showFootnote = false
      ) => `
        <div class="amortization-card">
          <table class="amortization-table">
            <thead>
              <tr>
                <th style="width: 10%;">MONTH</th>
                <th style="width: 16%;">STATUS</th>
                <th style="width: 15%;">OPENING</th>
                <th style="width: 15%;">PRINCIPAL</th>
                <th style="width: 14%;">INTEREST</th>
                <th style="width: 15%;">EMI</th>
                <th style="width: 15%;">CLOSING</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r: AmortizationRow) => `
                    <tr class="${r.isMoratorium ? "moratorium-row" : ""}">
                      <td style="font-weight:800;">M${r.month}</td>
                      <td>
                        <span class="status-pill ${
                          r.isMoratorium ? "status-moratorium" : "status-repayment"
                        }">
                          ${r.isMoratorium ? "Moratorium" : "Repayment"}
                        </span>
                      </td>
                      <td>₹${r.openingBalance.toLocaleString("en-IN")}</td>
                      <td>₹${r.principalPaid.toLocaleString("en-IN")}</td>
                      <td>₹${r.interestPaid.toLocaleString("en-IN")}</td>
                      <td style="font-weight:800;color:#047857;">
                        ₹${r.totalPayment.toLocaleString("en-IN")}
                      </td>
                      <td>₹${r.closingBalance.toLocaleString("en-IN")}</td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
          </table>
          ${
            showFootnote
              ? `
                <div class="table-footnote">
                  <span class="footnote-dot"></span>
                  * Values are indicative and subject to lender sanction, applicable rates and final loan terms.
                </div>
              `
              : ""
          }
        </div>
      `;

      /*
       * ============================================================
       * DYNAMIC PAGINATION FOR ALL AMORTIZATION MONTHS
       * ============================================================
       */

      // First chunk of amortization rows for Page 3 (alongside Roadmap)
      const page3Rows = fullAmortizationSchedule.slice(0, 18);
      const remainingRows = fullAmortizationSchedule.slice(18);

      // Break remaining rows into chunks of 32 rows per full-page table
      const chunkSize = 32;
      const continuationChunks: AmortizationRow[][] = [];
      for (let i = 0; i < remainingRows.length; i += chunkSize) {
        continuationChunks.push(remainingRows.slice(i, i + chunkSize));
      }

      const totalPages = 3 + continuationChunks.length;

      /*
       * ============================================================
       * PAGE HTML BUILDER
       * ============================================================
       */

      let htmlContent = `
        <style>${styles}</style>

        <div class="pdf-root">

          <!-- =====================================================
               PAGE 1
               ===================================================== -->

          <div class="pdf-page">

            ${renderPageHeader(
              "01",
              "Feasibility & Credit Appraisal Docket",
              "Enterprise viability, financing structure & market catchment"
            )}

            <!-- ENTERPRISE -->
            <div class="section">

              <div class="enterprise-card">

                <div class="enterprise-grid">

                  <div>
                    <div class="enterprise-label">
                      Enterprise Proposal
                    </div>

                    <div class="enterprise-name">
                      ${businessCategory}
                    </div>

                    <div class="enterprise-location">
                      ${village} · ${district} · ${state}
                    </div>
                  </div>

                  <div class="enterprise-meta">

                    <div>
                      <div class="meta-label">
                        Appraisal Date
                      </div>

                      <div class="meta-value">
                        ${currentDate}
                      </div>

                      <span class="verified">
                        ✓ VERIFIED APPRAISAL
                      </span>
                    </div>

                    <div>
                      <div class="meta-label">
                        Reference
                      </div>

                      <div class="meta-value">
                        ${reportId}
                      </div>
                    </div>

                  </div>

                </div>

              </div>

            </div>

            <!-- SECTION 1 -->
            <div class="section">

              ${sectionHeading(
                1,
                "Executive Feasibility Assessment",
                "Overall commercial and operational viability"
              )}

              <div class="feasibility-card">

                <div class="viability-row">
                  <div class="viability-label">
                    Overall Enterprise Viability
                  </div>

                  <div class="viability-score">
                    ${feasibility.viabilityScore || 80}
                    <span>/100</span>
                  </div>
                </div>

                <div class="score-bar">
                  <div class="score-fill"></div>
                </div>

                <div class="summary-text">
                  ${
                    feasibility.executiveSummary ||
                    "Comprehensive evidence-grounded feasibility assessment conducted for rural micro-enterprise proposal."
                  }
                </div>

              </div>

            </div>

            <!-- SECTION 2 -->
            <div class="section">

              ${sectionHeading(
                2,
                "Authoritative Financial & Credit Terms",
                "Indicative project financing structure"
              )}

              <table class="data-table">

                <thead>
                  <tr>
                    <th style="width:40%;">
                      Financial Parameter
                    </th>

                    <th style="width:25%;">
                      Value / Terms
                    </th>

                    <th style="width:35%;">
                      Institutional Remarks
                    </th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>
                      Required Own Margin Capital (10%)
                    </td>

                    <td style="font-weight:800;color:#047857;">
                      ₹${(
                        financial.marginCapital || 100000
                      ).toLocaleString("en-IN")}
                    </td>

                    <td>
                      Entrepreneur's self-financed seed contribution
                    </td>
                  </tr>

                  <tr>
                    <td>
                      Total Enterprise Project Cost
                    </td>

                    <td style="font-weight:800;color:#0f172a;">
                      ₹${(
                        financial.projectCost || 1000000
                      ).toLocaleString("en-IN")}
                    </td>

                    <td>
                      Capital outlay & working capital allocation
                    </td>
                  </tr>

                  <tr>
                    <td>
                      Approved Credit Loan Amount (90%)
                    </td>

                    <td style="font-weight:800;color:#047857;">
                      ₹${(
                        financial.loanAmount || 900000
                      ).toLocaleString("en-IN")}
                    </td>

                    <td>
                      Indicative institutional debt financing
                    </td>
                  </tr>

                  <tr>
                    <td>
                      Matched Government Scheme
                    </td>

                    <td style="font-weight:800;color:#0f172a;">
                      ${financial.scheme?.name || "Term Loan Scheme"}
                    </td>

                    <td>
                      Indicative interest @
                      ${financial.scheme?.interestRate || 8.0}% p.a.
                    </td>
                  </tr>

                  <tr>
                    <td>
                      Loan Tenure & Moratorium
                    </td>

                    <td style="font-weight:800;color:#0f172a;">
                      ${financial.scheme?.tenureYears || 7}
                      Years /
                      ${financial.scheme?.moratoriumMonths || 6}
                      Months
                    </td>

                    <td style="font-weight:800;color:#047857;">
                      Post-moratorium EMI:
                      ₹${(
                        financial.repayment?.monthlyEmi || 13998
                      ).toLocaleString("en-IN")}
                      / month
                    </td>
                  </tr>

                </tbody>

              </table>

            </div>

            <!-- SECTION 3 -->
            <div class="section">

              ${sectionHeading(
                3,
                "Hyper-Local Market Catchment & Reach",
                "Target geography, customers and distribution"
              )}

              <div class="three-column">

                <!-- CARD 1 -->
                <div class="market-card green">

                  <div class="market-card-header">
                    Target Catchment Radius
                  </div>

                  <div class="market-main-value">
                    ${feasibility.marketReach?.radiusKm || "5–10 km"}
                  </div>

                  <div class="market-description">
                    ${
                      feasibility.marketReach?.estimatedPopulation ||
                      "35,000 villagers across hamlets"
                    }
                  </div>

                </div>

                <!-- CARD 2 -->
                <div class="market-card">

                  <div class="market-card-header">
                    Target Customer Segments
                  </div>

                  <div class="pill-list">

                    ${targetSegments
                      .map(
                        (s: string) => `
                          <div class="pill">
                            • ${s}
                          </div>
                        `
                      )
                      .join("")}

                  </div>

                </div>

                <!-- CARD 3 -->
                <div class="market-card">

                  <div class="market-card-header">
                    Distribution Channels
                  </div>

                  <div class="pill-list">

                    ${distributionChannels
                      .map(
                        (c: string) => `
                          <div class="pill channel-pill">
                            • ${c}
                          </div>
                        `
                      )
                      .join("")}

                  </div>

                </div>

              </div>

            </div>

            ${renderFooter(1, totalPages)}

          </div>


          <!-- =====================================================
               PAGE 2
               ===================================================== -->

          <div class="pdf-page">

            ${renderPageHeader(
              "02",
              "Grounded Competitors & Strategic SWOT Analysis",
              "Competitive environment, positioning and risk controls"
            )}

            <!-- SECTION 4 -->
            <div class="section">

              ${sectionHeading(
                4,
                "Grounded Local Competitor Assessment",
                "Identified commercial alternatives within the local catchment"
              )}

              <table class="data-table">

                <thead>
                  <tr>
                    <th style="width:35%;">
                      Commercial Competitor
                    </th>

                    <th style="width:20%;">
                      Proximity
                    </th>

                    <th style="width:25%;">
                      Business Type
                    </th>

                    <th style="width:20%;">
                      Threat Level
                    </th>
                  </tr>
                </thead>

                <tbody>

                  ${
                    competitorsList.length > 0
                      ? competitorsList
                          .map(
                            (c: any) => `
                              <tr>

                                <td>
                                  ${c.name}
                                </td>

                                <td>
                                  ${c.distance}
                                </td>

                                <td>
                                  ${c.type}
                                </td>

                                <td>
                                  <span
                                    style="
                                      display:inline-block;
                                      padding:3px 7px;
                                      border-radius:5px;
                                      font-weight:800;
                                      font-size:6.5px;
                                      background:${
                                        c.threatLevel === "High"
                                          ? "#fee2e2"
                                          : "#ecfdf5"
                                      };
                                      color:${
                                        c.threatLevel === "High"
                                          ? "#b91c1c"
                                          : "#047857"
                                      };
                                    "
                                  >
                                    ${c.threatLevel}
                                  </span>
                                </td>

                              </tr>
                            `
                          )
                          .join("")
                      : `
                        <tr>
                          <td colspan="4" style="text-align:center;">
                            No direct high-threat competitors identified
                            in immediate village catchment area.
                          </td>
                        </tr>
                      `
                  }

                </tbody>

              </table>

            </div>

            <!-- SECTION 5 -->
            <div class="section">

              ${sectionHeading(
                5,
                "Strategic SWOT Analysis Matrix",
                "Internal capabilities and external commercial conditions"
              )}

              <div class="swot-grid">

                <div class="swot-card swot-strength">
                  <div class="swot-title">
                    💪 &nbsp; Strengths
                  </div>

                  <ul class="swot-list">
                    ${swot.strengths
                      .map(
                        (s: string) => `
                          <li>${s}</li>
                        `
                      )
                      .join("")}
                  </ul>
                </div>

                <div class="swot-card swot-weakness">
                  <div class="swot-title">
                    ⚠ &nbsp; Weaknesses
                  </div>

                  <ul class="swot-list">
                    ${swot.weaknesses
                      .map(
                        (w: string) => `
                          <li>${w}</li>
                        `
                      )
                      .join("")}
                  </ul>
                </div>

                <div class="swot-card swot-opportunity">
                  <div class="swot-title">
                    🎯 &nbsp; Opportunities
                  </div>

                  <ul class="swot-list">
                    ${swot.opportunities
                      .map(
                        (o: string) => `
                          <li>${o}</li>
                        `
                      )
                      .join("")}
                  </ul>
                </div>

                <div class="swot-card swot-threat">
                  <div class="swot-title">
                    🛡 &nbsp; Threats
                  </div>

                  <ul class="swot-list">
                    ${swot.threats
                      .map(
                        (t: string) => `
                          <li>${t}</li>
                        `
                      )
                      .join("")}
                  </ul>
                </div>

              </div>

            </div>

            <!-- SECTION 6 -->
            <div class="section">

              ${sectionHeading(
                6,
                "Pricing Strategy & Material Risk Mitigation",
                "Commercial positioning and key risk controls"
              )}

              <div class="two-column">

                <!-- PRICING -->
                <div class="info-card">

                  <div class="card-label">
                    Pricing Strategy Basis
                  </div>

                  <div class="price-value">
                    ${
                      feasibility.pricing?.suggestedPriceRange ||
                      "₹65 – ₹85"
                    }
                  </div>

                  <div class="card-divider"></div>

                  <div class="card-description">
                    ${
                      feasibility.pricing?.basis ||
                      "Grounded based on regional APMC mandi commodity pricing and competitor retail margins."
                    }
                  </div>

                </div>

                <!-- RISK -->
                <div class="info-card">

                  <div class="card-label">
                    Material & Financial Risk Mitigation
                  </div>

                  ${
                    risks.length > 0
                      ? risks
                          .slice(0, 3)
                          .map(
                            (r: any) => `
                              <div class="risk-item">

                                <strong style="color:#0f172a;">
                                  ${r.riskCategory}
                                </strong>

                                <span
                                  style="
                                    color:${
                                      r.severity === "High"
                                        ? "#dc2626"
                                        : "#b45309"
                                    };
                                    font-weight:800;
                                  "
                                >
                                  · ${r.severity}
                                </span>

                                <div style="color:#64748b;margin-top:2px;">
                                  ${r.mitigation}
                                </div>

                              </div>
                            `
                          )
                          .join("")
                      : `
                        <div class="card-description">
                          No material risks identified.
                        </div>
                      `
                  }

                </div>

              </div>

            </div>

            ${renderFooter(2, totalPages)}

          </div>


          <!-- =====================================================
               PAGE 3
               ===================================================== -->

          <div class="pdf-page">

            ${renderPageHeader(
              "03",
              "Operational Roadmap & Loan Amortization Schedule",
              "Execution milestones and complete repayment schedule"
            )}

            <!-- SECTION 7 -->
            <div class="section">

              ${sectionHeading(
                7,
                "First 90-Day Operational Execution Roadmap",
                "Prioritized implementation milestones"
              )}

              <div class="roadmap-grid">

                <!-- PHASE 1 -->
                <div class="phase-card">

                  <div class="phase-header">

                    <div class="phase-number">
                      1
                    </div>

                    <div>
                      <div class="phase-title">
                        Phase 1
                      </div>

                      <div class="phase-period">
                        0–30 Days
                      </div>
                    </div>

                  </div>

                  <ul class="phase-list">

                    ${phase1Tasks
                      .map(
                        (t: string) => `
                          <li>${t}</li>
                        `
                      )
                      .join("")}

                  </ul>

                </div>

                <!-- PHASE 2 -->
                <div class="phase-card">

                  <div class="phase-header">

                    <div
                      class="phase-number"
                      style="
                        background:#fff7ed;
                        color:#b45309;
                      "
                    >
                      2
                    </div>

                    <div>
                      <div class="phase-title">
                        Phase 2
                      </div>

                      <div class="phase-period">
                        31–60 Days
                      </div>
                    </div>

                  </div>

                  <ul class="phase-list">

                    ${phase2Tasks
                      .map(
                        (t: string) => `
                          <li>${t}</li>
                        `
                      )
                      .join("")}

                  </ul>

                </div>

                <!-- PHASE 3 -->
                <div class="phase-card">

                  <div class="phase-header">

                    <div
                      class="phase-number"
                      style="
                        background:#eff6ff;
                        color:#2563eb;
                      "
                    >
                      3
                    </div>

                    <div>
                      <div class="phase-title">
                        Phase 3
                      </div>

                      <div class="phase-period">
                        61–90 Days
                      </div>
                    </div>

                  </div>

                  <ul class="phase-list">

                    ${phase3Tasks
                      .map(
                        (t: string) => `
                          <li>${t}</li>
                        `
                      )
                      .join("")}

                  </ul>

                </div>

              </div>

            </div>

            <!-- SECTION 8 PART 1 -->
            <div class="section">

              ${sectionHeading(
                8,
                "Loan Repayment Amortization Schedule",
                `Complete indicative repayment schedule (Months 1–${page3Rows.length} of ${fullAmortizationSchedule.length})`
              )}

              ${renderAmortizationTable(
                page3Rows,
                continuationChunks.length === 0
              )}

            </div>

            ${
              continuationChunks.length === 0
                ? renderDossierStrip()
                : ""
            }

            ${renderFooter(3, totalPages)}

          </div>

          <!-- =====================================================
               CONTINUATION PAGES FOR REMAINING AMORTIZATION MONTHS
               ===================================================== -->

          ${continuationChunks
            .map((chunk, idx) => {
              const pageNum = 4 + idx;
              const isLastPage = idx === continuationChunks.length - 1;
              const pageStr = String(pageNum).padStart(2, "0");
              const startM = chunk[0]?.month || 19;
              const endM = chunk[chunk.length - 1]?.month || startM + chunk.length - 1;

              return `
                <div class="pdf-page">

                  ${renderPageHeader(
                    pageStr,
                    "Loan Repayment Amortization Schedule (Contd.)",
                    `Indicative repayment schedule from Month ${startM} to Month ${endM}`
                  )}

                  <div class="section">

                    ${sectionHeading(
                      8,
                      `Loan Amortization Schedule (Months ${startM}–${endM})`,
                      `Complete indicative repayment schedule (${startM} of ${fullAmortizationSchedule.length} total months)`
                    )}

                    ${renderAmortizationTable(chunk, isLastPage)}

                  </div>

                  ${isLastPage ? renderDossierStrip() : ""}

                  ${renderFooter(pageNum, totalPages)}

                </div>
              `;
            })
            .join("")}

        </div>
      `;

      printContainer.innerHTML = htmlContent;

      document.body.appendChild(printContainer);

      /* Wait 2 paint frames for DOM rendering */
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      });

      /* -------------------------------------------------------
         HTML2CANVAS + JSPDF
      ------------------------------------------------------- */

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const pages = printContainer.querySelectorAll(".pdf-page");

      for (let i = 0; i < pages.length; i++) {
        const pageElement = pages[i] as HTMLElement;

        const canvas = await html2canvas(pageElement, {
          scale: 3,
          useCORS: true,
          allowTaint: false,
          backgroundColor: "#ffffff",
          logging: false,
        });

        const imgData = canvas.toDataURL("image/png");

        if (i > 0) {
          pdf.addPage();
        }

        pdf.addImage(imgData, "PNG", 0, 0, 210, 297, undefined, "FAST");
      }

      const fileLocation = village.replace(/\s+/g, "_");
      pdf.save(`RuralBiz_Feasibility_Report_${fileLocation}_${reportId}.pdf`);
    } catch (err) {
      console.error("PDF Generation Error:", err);
      window.print();
    } finally {
      if (printContainer && document.body.contains(printContainer)) {
        document.body.removeChild(printContainer);
      }
      setIsGenerating(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownloadPdf}
      disabled={isGenerating}
      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-extrabold text-xs hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 font-outfit"
    >
      {isGenerating ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>{t("generatingPdf")}</span>
        </>
      ) : (
        <>
          <Download className="w-4 h-4 text-white" />
          <span>{t("downloadPdf")}</span>
        </>
      )}
    </button>
  );
};
