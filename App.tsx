
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import LanguageSelector from './components/LanguageSelector';
import ImageUploader from './components/ImageUploader';
import DiagnosisResult from './components/DiagnosisResult';
import LoadingScreen from './components/LoadingScreen';
import { AppStatus, CropDiagnosis } from './types';
import { SUPPORTED_LANGUAGES } from './constants';
import { analyzeCropDisease } from './services/geminiService';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [langCode, setLangCode] = useState<string>('en');
  const [diagnosis, setDiagnosis] = useState<CropDiagnosis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const selectedLangName = SUPPORTED_LANGUAGES.find(l => l.code === langCode)?.name || 'English';

  const handleImageAnalysis = async (base64: string) => {
    try {
      setPreviewImage(`data:image/jpeg;base64,${base64}`);
      setError(null);
      setStatus(AppStatus.ANALYZING);
      
      const result = await analyzeCropDisease(base64, selectedLangName);
      setDiagnosis(result);
      setStatus(AppStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred during analysis.');
      setStatus(AppStatus.ERROR);
    }
  };

  const reset = () => {
    setStatus(AppStatus.IDLE);
    setDiagnosis(null);
    setError(null);
    setPreviewImage(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-8">
          {/* Controls Section */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100">
            <div className="grid md:grid-cols-2 gap-6 items-end">
              <LanguageSelector 
                selectedLanguage={langCode} 
                onLanguageChange={setLangCode} 
              />
              <div className="text-sm text-emerald-600 text-right hidden md:block">
                Supported for multiple global and regional languages.
              </div>
            </div>
          </div>

          {/* Main Action Area */}
          {status === AppStatus.IDLE && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-extrabold text-emerald-900">Protect Your Yield</h2>
                <p className="text-emerald-700">Get instant AI diagnosis for plant diseases by uploading a clear photo.</p>
              </div>
              <ImageUploader onImageSelected={handleImageAnalysis} disabled={false} />
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="bg-white p-4 rounded-xl text-center border border-emerald-50">
                  <div className="text-2xl mb-1">📸</div>
                  <div className="text-sm font-semibold text-emerald-900">Step 1</div>
                  <div className="text-xs text-emerald-600">Snap a clear photo of the leaf or fruit</div>
                </div>
                <div className="bg-white p-4 rounded-xl text-center border border-emerald-50">
                  <div className="text-2xl mb-1">🤖</div>
                  <div className="text-sm font-semibold text-emerald-900">Step 2</div>
                  <div className="text-xs text-emerald-600">AI analyzes for symptoms and pests</div>
                </div>
                <div className="bg-white p-4 rounded-xl text-center border border-emerald-50">
                  <div className="text-2xl mb-1">🌿</div>
                  <div className="text-sm font-semibold text-emerald-900">Step 3</div>
                  <div className="text-xs text-emerald-600">Follow the expert solutions provided</div>
                </div>
              </div>
            </div>
          )}

          {status === AppStatus.ANALYZING && (
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-emerald-100">
              <LoadingScreen />
            </div>
          )}

          {status === AppStatus.ERROR && (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-rose-100 text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 text-rose-600 rounded-full">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Analysis Failed</h3>
              <p className="text-gray-600">{error}</p>
              <button 
                onClick={reset}
                className="px-6 py-2 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {status === AppStatus.SUCCESS && diagnosis && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <button 
                  onClick={reset}
                  className="inline-flex items-center px-4 py-2 text-sm font-medium text-emerald-700 bg-emerald-100 rounded-lg hover:bg-emerald-200 transition-colors"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  New Diagnosis
                </button>
                <div className="text-sm font-medium text-emerald-800">
                  Result in {selectedLangName}
                </div>
              </div>

              {previewImage && (
                <div className="flex justify-center">
                   <div className="relative group max-w-md w-full">
                    <img 
                      src={previewImage} 
                      alt="Analyzed crop" 
                      className="w-full h-64 object-cover rounded-2xl border-4 border-white shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl flex items-end p-4">
                      <span className="text-white text-xs font-medium">Original Capture</span>
                    </div>
                  </div>
                </div>
              )}

              <DiagnosisResult diagnosis={diagnosis} />
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 py-8">
        <div className="container mx-auto px-4 text-center space-y-4">
          <p className="text-gray-500 text-sm">
            Powered by advanced Gemini AI for precision agriculture.
          </p>
          <div className="flex justify-center space-x-6 text-emerald-600">
            <span className="text-xs font-medium">Private & Secure</span>
            <span className="text-xs font-medium">Real-time Analysis</span>
            <span className="text-xs font-medium">Multilingual Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
