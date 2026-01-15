
import React, { useState } from 'react';
import { StudentData, PredictionResults } from './types';
import { getStudentAnalysis } from './services/geminiService';
import InputForm from './components/InputForm';
import Dashboard from './components/Dashboard';
import StudyPlan from './components/StudyPlan';
import ChatMentor from './components/ChatMentor';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [student, setStudent] = useState<StudentData | null>(null);
  const [results, setResults] = useState<PredictionResults | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (data: StudentData) => {
    setIsLoading(true);
    setError(null);
    setStudent(data);
    try {
      const analysis = await getStudentAnalysis(data);
      setResults(analysis);
    } catch (err) {
      setError("Failed to generate AI analysis. Please check your internet connection or API key.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const downloadReport = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <i className="fas fa-graduation-cap text-white text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">EduPredict AI</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Student Performance Engine</p>
          </div>
        </div>
        {results && (
          <button 
            onClick={downloadReport}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
          >
            <i className="fas fa-download"></i> Export PDF
          </button>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column - Input & Chat */}
        <div className="lg:col-span-4 space-y-8">
          <InputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          {student && !isLoading && (
            <ChatMentor student={student} />
          )}
        </div>

        {/* Right Column - Results */}
        <div className="lg:col-span-8 space-y-8 print:block">
          {!results && !isLoading && (
            <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-20 text-center">
              <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-chart-line text-indigo-400 text-3xl"></i>
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Ready to Analyze</h2>
              <p className="text-slate-500 max-w-sm">
                Enter a student's metrics on the left to generate their performance prediction and personalized mentor plan.
              </p>
            </div>
          )}

          {isLoading && (
            <div className="space-y-6">
              <div className="h-64 bg-slate-200 animate-pulse rounded-2xl"></div>
              <div className="h-40 bg-slate-200 animate-pulse rounded-2xl"></div>
              <div className="h-40 bg-slate-200 animate-pulse rounded-2xl"></div>
            </div>
          )}

          {results && !isLoading && (
            <>
              <Dashboard results={results} />
              <StudyPlan results={results} />
            </>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl flex items-center gap-3">
              <i className="fas fa-exclamation-circle"></i>
              {error}
            </div>
          )}
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-200 text-center">
        <p className="text-slate-400 text-sm">
          &copy; 2024 AI Mentor System. Powered by Google Gemini.
        </p>
      </footer>
    </div>
  );
};

export default App;
