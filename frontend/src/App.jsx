import React, { useState, useEffect } from 'react';
import ImageUpload from './components/ImageUpload';
import ResultsDashboard from './components/ResultsDashboard';
import { Leaf, LogOut } from 'lucide-react';
import StaticFarmerGuide from './components/StaticFarmerGuide';
import { supabase } from './lib/supabase';
import Auth from './components/Auth';
import HistoryList from './components/HistoryList';

function App() {
  const [session, setSession] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' or 'history'

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const resetAnalysis = () => {
    setAnalysisResult(null);
    setError(null);
    setActiveTab('dashboard'); // Optional: ensure we are on dashboard
  };

  const handlePredictionResult = async (data) => {
    setAnalysisResult(data);
    console.log("Recommendations from Backend:", data?.recommendations);

    if (session?.user && data?.prediction) {
      try {
        await supabase.from('prediction_history').insert([{
          user_id: session.user.id,
          disease_category: data.prediction.disease_category,
          confidence_score: data.prediction.confidence_score,
          is_healthy: data.prediction.is_healthy,
          severity_level: data.gradcam_analysis?.severity_level || '-',
          disease_intensity_percent: data.gradcam_analysis?.disease_intensity_percent || 0.0,
          heatmap_base64: data.gradcam_analysis?.heatmap_base64 || ''
        }]);
      } catch (err) {
        console.error("Failed to save history:", err);
      }
    }
  };

  const loadSampleData = () => {
    setAnalysisResult({
      prediction: {
        disease_category: "Bacterial_blight",
        confidence_score: 87.5,
        is_healthy: false
      },
      gradcam_analysis: {
        disease_intensity_percent: 65.0,
        severity_level: "IV",
        heatmap_base64: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=" // Tiny transparent pixel placeholder
      },
      recommendations: {
        treatment_plan: "1. Spray Streptocycline sulphate (0.5 gm) + Copper Oxychloride (25 gm) per 10 liters of water.\n2. Use disease-free seeds and crop rotation with non-host crops like pulses.\n3. Apply copper-based bactericides (e.g., Copper Hydroxide).\n4. Remove and destroy infected plant debris."
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => { resetAnalysis(); setActiveTab('dashboard'); }}>
              <Leaf className="h-8 w-8 text-agri-green-600 mr-2" />
              <span className="text-xl font-bold text-gray-900">CottonGuard</span>
            </div>
            <div className="flex items-center space-x-4">
              {session && (
                <div className="flex items-center space-x-2 mr-4">
                  <button
                    onClick={() => { resetAnalysis(); setActiveTab('dashboard'); }}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-agri-green-100 text-agri-green-800' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => setActiveTab('history')}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'history' ? 'bg-agri-green-100 text-agri-green-800' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    History
                  </button>
                </div>
              )}
              {session && (
                <button
                  onClick={handleSignOut}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors flex items-center shadow-sm"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </button>
              )}
              {/* <button
                onClick={() => { loadSampleData(); setActiveTab('dashboard'); }}
                className="px-4 py-2 text-sm font-medium text-agri-green-700 bg-agri-green-50 hover:bg-agri-green-100 rounded-lg border border-agri-green-200 transition-colors shadow-sm"
              >
                Try Demo
              </button> */}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {!session ? (
          <Auth onAuthComplete={() => { }} />
        ) : (
          <>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
              </div>
            )}

            {!analysisResult && activeTab === 'dashboard' ? (
              <div className="max-w-3xl mx-auto">
                <div className="text-center mb-10">
                  <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
                    Smart Cotton Disease Detection
                  </h1>
                  <p className="text-lg text-gray-600">
                    Upload a photo of your cotton crop leaf. Our AI will analyze it for diseases and provide actionable agricultural advice.
                  </p>
                </div>
                <ImageUpload
                  setResult={handlePredictionResult}
                  setLoading={setLoading}
                  setError={setError}
                  loading={loading}
                />
                <StaticFarmerGuide />
              </div>
            ) : activeTab === 'history' ? (
              <HistoryList session={session} />
            ) : (
              <ResultsDashboard
                data={analysisResult}
                onReset={resetAnalysis}
              />
            )}
          </>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm">
            &copy; 2024 CottonGuard AI. Helping Farmers Grow Better.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
