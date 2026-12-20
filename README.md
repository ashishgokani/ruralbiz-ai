# RuralBiz AI

**AI-Driven Hyper-Local Business Advisory and Financial Structuring Assistant for Rural Micro-Entrepreneurs**

> Built for **MSU Hackathrone 2026-27**
>
> **Team Name:** `_______________`

---

## 👥 Team Members

| # | Name | GitHub Profile | Role |
| :-: | :--- | :--- | :--- |
| 1 | **Ashish** | [@ashishgokani](https://github.com/ashishgokani) | Team Lead · Core Backend Architecture, Vertex AI / Gemini Integration & Financial Engine |
| 2 | **Janavi** | [@janavi021](https://github.com/janavi021) | Frontend Engineering · Dashboard, Financials & PDF Report Exporter |
| 3 | **Manthan** | [@Manthan2806](https://github.com/Manthan2806) | Backend Engineering · REST API Routes, Controllers, Location Service & Data Scripts |
| 4 | **Isha** | [@Isha9036](https://github.com/Isha9036) | Frontend Engineering · Core Pages, Localization, Voice UI & Reusable Components |
| 5 | **Pranjal** | [@Pranjal-agr](https://github.com/Pranjal-agr) | Documentation, Minor UI/Config Polish & Quality Assurance |

---

## 📖 Project Overview

**RuralBiz AI** empowers rural entrepreneurs, self-help groups (SHGs), and micro-enterprise planners to evaluate whether a proposed business idea is financially and commercially viable **before** taking on debt.

By entering a location (State → District → Taluka/Block → Village), a business category (or custom idea), and available margin capital (10%), RuralBiz AI combines a **deterministic government-scheme financial engine** with **Google Cloud Vertex AI (Gemini)** to deliver:

- Concessional loan eligibility and 10% margin / 90% loan structuring
- Month-by-month EMI amortization schedules with moratorium grace periods
- Hyper-local market viability scoring, competitor awareness, SWOT, and risk analysis
- What-if cash-flow stress testing (Debt Service Coverage Ratio — DSCR)
- A 90-day operational action plan and an interactive multilingual AI Business Advisor
- A downloadable, multi-page PDF feasibility report

---

## ✨ Key Feature Capabilities

- **Hyper-Local Feasibility Analysis:** Generates location-aware market insights, viability scores, competitor context, SWOT analysis, risk heatmaps, and 90-day launch roadmaps tailored to Indian rural blocks and towns.
- **Deterministic Financial Engine (10% / 90% Linking):** Automatically computes project cost, loan amount, working capital allocation (50% raw materials, 30% machinery/equipment, 10% utilities/transport, 10% emergency buffer), and post-moratorium EMI schedules in under 5 ms.
- **What-If Cash Flow Stress Simulator:** Simulates revenue drops and expense spikes to evaluate business resilience (`SAFE`, `WARN`, `CRITICAL`) using DSCR metrics.
- **Multilingual Support (English & Hindi Fully Localized):** Full end-to-end Hindi translation across UI, loading screens, AI-generated reports, and the AI Business Advisor, with a 16-language Indian selector UI (fallback to English for presentation languages not yet translated).
- **Voice-Enabled Accessibility:** Built-in voice dictation input and audio readout components to support users who prefer speaking or listening over typing.
- **Side-by-Side Business Comparison:** Compares 2 to 3 micro-enterprise ideas for the same location and capital to help entrepreneurs choose the strongest option.
- **AI Business Advisor Q&A:** Interactive follow-up chat grounded in the generated feasibility report context.
- **PDF Feasibility Report Exporter:** Client-side multi-page A4 PDF export using `html2canvas` and `jspdf` suitable for bank/scheme review discussions.
- **All-India Location Discovery:** Bundled All-India location dataset paired with dynamic Vertex AI lookup endpoints and in-memory caching for districts and talukas.
- **Synthetic Fallback Engine:** Graceful fallback response generation when Vertex AI credentials or network access are unavailable during local testing.

---

## 💻 Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript 5, Vite 5, Tailwind CSS 3, Framer Motion, Lucide React |
| **PDF & Export** | `html2canvas`, `jspdf` |
| **Backend** | Node.js, Express 4, TypeScript 5, `ts-node-dev` |
| **AI & Cloud** | Google Cloud Vertex AI (OAuth Service Account JWT auth for Gemini models), `@google/generative-ai` |
| **Security & Middleware** | `helmet`, `cors`, `express-rate-limit`, `dotenv` |
| **Data & Caching** | Bundled TypeScript datasets (`india-locations.ts`, `business-categories.ts`) + in-memory server cache |

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    U["Rural Entrepreneur / Browser"] --> FE["React + Vite Client (:3000)"]
    FE -- "/api/v1 proxy" --> API["Express API Server (:5000)"]
    API --> SEC["Helmet + CORS + Rate Limit"]
    SEC --> CTRL["Analysis & Location Controllers"]
    CTRL --> FIN["Deterministic Financial Engine"]
    CTRL --> LOC["In-Memory Location Cache"]
    CTRL --> AI["GeminiService -> VertexAIService"]
    AI -- "Service Account OAuth JWT" --> VAI["Google Cloud Vertex AI (Gemini)"]
    AI -. "Fallback on error/offline" .-> FB["Synthetic Fallback Engine"]
    FE --> PDF["PDF Exporter (html2canvas + jsPDF)"]
    FE --> VOICE["Voice Dictation & Audio Readout"]
```

---

## 📁 Folder Structure

```text
ruralbiz-ai/
├── client/                                 # React + Vite + TypeScript frontend
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   ├── vite.config.ts                      # Dev server (:3000) & /api proxy -> :5000
│   └── src/
│       ├── main.tsx                        # App entry point
│       ├── index.css                       # Global Tailwind & custom styles
│       ├── App.tsx                         # Root layout, navigation & ErrorBoundary
│       ├── components/
│       │   ├── common/
│       │   │   ├── Header.tsx              # Navbar, centered tabs & language switcher
│       │   │   ├── Footer.tsx              # App footer
│       │   │   └── SearchableSelect.tsx    # Filterable dropdown for locations/categories
│       │   ├── pdf/
│       │   │   └── EnterprisePdfExporter.tsx # Multi-page PDF report generator
│       │   └── voice/
│       │       ├── AudioReadoutButton.tsx  # Text-to-speech playback
│       │       └── VoiceDictationButton.tsx # Speech-to-text dictation
│       ├── context/
│       │   └── LanguageContext.tsx         # Translation dictionary (EN/HI + selector list)
│       ├── data/
│       │   ├── business-categories.ts      # Curated rural business categories
│       │   └── india-locations.ts          # All-India States/Districts/Talukas dataset
│       ├── pages/
│       │   ├── LandingPage.tsx             # Overview & feature highlights
│       │   ├── AnalyzePage.tsx             # Input wizard for feasibility analysis
│       │   ├── LoadingPage.tsx             # Animated radar & localized progress steps
│       │   ├── DashboardPage.tsx           # Viability dashboard, SWOT, roadmap & AI advisor
│       │   ├── FinancialsPage.tsx          # EMI, moratorium & scheme breakdown view
│       │   └── ComparePage.tsx             # Side-by-side business comparison
│       ├── services/
│       │   └── api-client.ts               # Fetch wrapper for /api/v1 endpoints
│       ├── types/
│       │   └── analysis.ts                 # Shared TypeScript interfaces
│       └── utils/
│           └── financial-calculator.ts     # Client-side instant margin/EMI helpers
│
├── server/                                 # Node.js + Express + TypeScript backend
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts                        # Express bootstrap, middleware & server startup
│       ├── config/
│       │   └── env.ts                      # Environment variable loader
│       ├── routes/
│       │   └── api-routes.ts               # /api/v1 route definitions
│       ├── controllers/
│       │   ├── analysis-controller.ts      # Feasibility, calculate, simulate, advisor & compare
│       │   └── location-controller.ts      # Dynamic districts & talukas with caching
│       ├── engine/
│       │   ├── financial-engine.ts         # Scheme routing, amortization & DSCR stress test
│       │   ├── prompts.ts                  # System & user prompts (EN/HI aware)
│       │   ├── gemini-schema.ts            # Structured JSON schema for AI outputs
│       │   └── fallback-engine.ts          # Deterministic fallback report generator
│       ├── services/
│       │   ├── gemini-service.ts           # AI service gateway
│       │   └── vertex-ai-service.ts        # Vertex AI OAuth JWT auth & REST integration
│       └── scripts/
│           └── generate-locations.ts       # Utility script to generate location dataset
│
├── .gitignore                              # Excludes secrets, node_modules, dist & internal docs
└── README.md
```

---

## 🗄️ Database & Data Storage

RuralBiz AI is intentionally designed as a **stateless, zero-database-setup application** for rapid hackathon deployment and privacy:

- **No external database required** (no PostgreSQL, MongoDB, or Redis setup needed to run locally).
- **Static Reference Data:** Bundled inside `client/src/data/india-locations.ts` and `client/src/data/business-categories.ts`.
- **Server-Side Caching:** `LocationController` maintains an in-memory cache (`locationCache`) to avoid repeated Vertex AI calls for already-queried states and districts during server uptime.
- **OAuth Token Caching:** `VertexAIService` caches Google Cloud access tokens in memory until 5 minutes before expiry.
- **Future Scope:** Persisting saved reports, user accounts, and district-level historical analytics can be backed by PostgreSQL / Supabase or Firestore.

---

## 🔌 API Reference (`/api/v1`)

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Service health check and status |
| `GET` | `/api/v1/locations/districts?state=<state>` | Fetch official districts for a State/UT |
| `GET` | `/api/v1/locations/talukas?state=<state>&district=<district>` | Fetch sub-districts/talukas for a district |
| `POST` | `/api/v1/analyze` | Run full feasibility analysis (financial engine + AI) |
| `POST` | `/api/v1/financial/calculate` | Real-time 10%/90% margin & scheme calculation |
| `POST` | `/api/v1/simulate` | What-if cash-flow & DSCR stress test simulation |
| `POST` | `/api/v1/advisor` | Multilingual AI Business Advisor follow-up Q&A |
| `POST` | `/api/v1/compare` | Compare 2–3 micro-enterprise options side by side |

---

## 🏦 Government Loan Scheme Rules

Implemented deterministically in `server/src/engine/financial-engine.ts`:

| Scheme | Project Cost | Max Loan Cap | Interest Rate | Tenure | Moratorium |
| :--- | :--- | :--- | :-: | :-: | :-: |
| **Micro Finance Scheme** | Up to ₹1.40 Lakh | ₹1.25 Lakh (up to 90%) | 6.5% p.a. | 3 Years (36 mo) | 3 Months |
| **Term Loan Scheme** | ₹1.40 Lakh – ₹50.00 Lakh | ₹45.00 Lakh (up to 90%) | 8.0% p.a. | 7 Years (84 mo) | 6 Months |
| **Cap Exceeded** | Above ₹50.00 Lakh | Capped at ₹45.00 Lakh | 8.0% p.a. | 7 Years (84 mo) | 6 Months |

---

## 🔐 Environment Variables

Create a `server/.env` file (**never commit this file** — it is ignored by `.gitignore`):

```env
PORT=5000
NODE_ENV=development

# Google Cloud Vertex AI configuration
GOOGLE_CLOUD_PROJECT=your-gcp-project-id
GOOGLE_CLOUD_LOCATION=us-central1
GOOGLE_APPLICATION_CREDENTIALS=./gcp-credentials.json

# Optional Gemini API key configuration
GEMINI_API_KEY=your-gemini-api-key-if-used
GEMINI_MODEL=gemini-1.5-flash

# Optional flags
ENABLE_FALLBACK_MOCK=false
CORS_ORIGIN=*
```

> **Credentials File:** Place your Google Cloud Service Account JSON key at `server/gcp-credentials.json` (also ignored by `.gitignore`). If omitted, the backend automatically switches to the built-in synthetic fallback engine so the UI can still be demonstrated safely.

---

## 🚀 Installation & Setup Instructions

### Prerequisites
- **Node.js** `v18+` (recommended `v20 LTS`)
- **npm** `v9+`
- *(Optional for live AI responses)* A Google Cloud project with **Vertex AI API** enabled and a Service Account JSON key

### 1. Clone the Repository
```bash
git clone https://github.com/ashishgokani/ruralbiz-ai.git
cd ruralbiz-ai
```

### 2. Setup & Run the Backend Server
```bash
cd server
npm install
# Create .env (see Environment Variables section above) and add gcp-credentials.json if using live Vertex AI
npm run dev
```
The backend runs on **`http://localhost:5000`** (health check: `http://localhost:5000/api/v1/health`).

### 3. Setup & Run the Frontend Client
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
The frontend runs on **`http://localhost:3000`** and proxies `/api` requests to `http://localhost:5000` automatically via `client/vite.config.ts`.

### 4. Production Build
```bash
# Backend build
cd server
npm run build
npm start

# Frontend build
cd ../client
npm run build
npm run preview
```

---

## 🛡️ Security Notes

- HTTP security headers enabled via `helmet`.
- API rate limiting enabled via `express-rate-limit` (200 requests per 15-minute window).
- `.env` and `gcp-credentials.json` are excluded from version control via `.gitignore`.
- Never commit API keys, service account files, or personal access tokens to GitHub.

---

## 🔮 Future Enhancements

- Full native dictionaries for all 16 languages listed in the language switcher
- Persistent cloud database for saving user reports and tracking applications
- Direct integration with live government scheme eligibility portals and district-level mandi/pricing APIs
- Role-based dashboards for bank officers, NGOs, and rural facilitators

---

<p align="center">
  Built with purpose for rural entrepreneurship · <strong>MSU Hackathrone 2026-27</strong>
</p>
