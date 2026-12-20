import React, { useState } from "react";
import { Header } from "./components/common/Header";
import { Footer } from "./components/common/Footer";
import { LandingPage } from "./pages/LandingPage";
import { AnalyzePage } from "./pages/AnalyzePage";
import { LoadingPage } from "./pages/LoadingPage";
import { DashboardPage } from "./pages/DashboardPage";
import { FinancialsPage } from "./pages/FinancialsPage";
import { ComparePage } from "./pages/ComparePage";
import { LanguageProvider } from "./context/LanguageContext";
import { AnalysisResponse, LocationInput } from "./types/analysis";
import { ApiClient } from "./services/api-client";
import { AlertTriangle, RefreshCw } from "lucide-react";

// Error Boundary Component to prevent white screens on any rendering errors
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean; error: any }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("UI Render Error Boundary caught an exception:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-4">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 font-outfit mb-2">Something went wrong while displaying the dashboard</h2>
          <p className="text-xs text-slate-500 max-w-md mb-6 leading-relaxed">
            {this.state.error?.message || "An unexpected rendering error occurred."}
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, error: null });
              window.location.reload();
            }}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-all flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reload Application</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"landing" | "analyze" | "loading" | "dashboard">("landing");
  const [analysisData, setAnalysisData] = useState<AnalysisResponse | null>(null);

  const handleStartAnalysis = () => {
    setActiveTab("analyze");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmitAnalysis = async (payload: {
    location: LocationInput;
    businessCategory: string;
    subCategory?: string;
    marginCapital: number;
    language: string;
    userExperience?: string;
  }) => {
    setActiveTab("loading");
    window.scrollTo({ top: 0, behavior: "smooth" });

    try {
      const result = await ApiClient.analyzeBusiness(payload);
      setAnalysisData(result);
      setActiveTab("dashboard");
    } catch (err: any) {
      alert(err.message || "Failed to complete business feasibility analysis.");
      setActiveTab("analyze");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-900 font-sans">
      <div>
        <Header activeTab={activeTab} onNavigate={(tab: any) => setActiveTab(tab)} />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ErrorBoundary>
            {activeTab === "landing" && (
              <LandingPage onStartAnalysis={handleStartAnalysis} />
            )}

            {activeTab === "analyze" && (
              <AnalyzePage
                onSubmitAnalysis={handleSubmitAnalysis}
                onBack={() => setActiveTab("landing")}
              />
            )}

            {activeTab === "loading" && <LoadingPage />}

            {activeTab === "dashboard" && analysisData && (
              <DashboardPage
                data={analysisData}
                onNewAnalysis={() => setActiveTab("analyze")}
              />
            )}
          </ErrorBoundary>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
