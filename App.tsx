import React, { useState } from 'react';
import InputForm from './components/InputForm';
import Dashboard from './components/Dashboard';
import { UserProfile, HRAnalysisResponse } from './types';
import { fetchHRAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [report, setReport] = useState<HRAnalysisResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (profile: UserProfile) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchHRAdvice(profile);
      setReport(data);
    } catch (err) {
      setError("Failed to generate report. Please try again or check your API key.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setReport(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      {/* Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              C
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">Offer<span className="text-blue-600">Compass</span></span>
          </div>
          <div className="text-sm text-slate-500 hidden md:block">
            Powered by Gemini 2.0 Flash
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 max-w-2xl mx-auto">
                <p className="font-bold">System Error</p>
                <p className="text-sm">{error}</p>
            </div>
        )}

        {!report ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in-up">
            <div className="text-center mb-10 max-w-2xl">
              <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
                Can a "Double-Non" grad still earn <span className="text-blue-600">10k+</span>?
              </h1>
              <p className="text-lg text-slate-600">
                The market has changed. The bar has risen. Get a data-driven reality check and a precise learning roadmap from an AI simulating a Big Tech HR Director.
              </p>
            </div>
            <div className="w-full">
              <InputForm onSubmit={handleFormSubmit} isLoading={loading} />
            </div>
            
            {/* Social Proof / Stats Ticker */}
            <div className="mt-12 grid grid-cols-3 gap-8 text-center opacity-60">
                <div>
                    <div className="text-2xl font-bold text-slate-800">500+</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wide">Hours Required</div>
                </div>
                 <div>
                    <div className="text-2xl font-bold text-slate-800">4%</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wide">Resume Pass Rate</div>
                </div>
                 <div>
                    <div className="text-2xl font-bold text-slate-800">¥12k</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wide">Avg Start Salary</div>
                </div>
            </div>
          </div>
        ) : (
          <Dashboard data={report} onReset={handleReset} />
        )}
      </main>
      
      <footer className="border-t border-slate-200 bg-white mt-auto py-8 text-center text-slate-400 text-sm">
        <p>© 2025 OfferCompass. Data simulated based on industry trends (Boss Zhipin, Lagou, Juejin).</p>
      </footer>
    </div>
  );
};

export default App;