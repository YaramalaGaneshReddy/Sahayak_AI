import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { EligibilityFormPage } from './pages/EligibilityFormPage';
import { ResultsPage } from './pages/ResultsPage';
import { SchemeDetailPage } from './pages/SchemeDetailPage';
import { ChatPage } from './pages/ChatPage';
import { SavedSchemesPage } from './pages/SavedSchemesPage';
import { SchemesListPage } from './pages/SchemesListPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import './i18n';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[#FAF8F5] text-slate-800 flex flex-col font-sans selection:bg-rust-500 selection:text-white">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/eligibility" element={<EligibilityFormPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/schemes" element={<SchemesListPage />} />
              <Route path="/schemes/:id" element={<SchemeDetailPage />} />
              <Route path="/chat" element={<ChatPage />} />
              <Route path="/saved" element={<SavedSchemesPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Routes>
          </main>

          {/* Clean Light Footer */}
          <footer className="border-t border-[#EAE5DC] py-6 text-center text-xs text-gray-500 bg-white flex flex-col items-center justify-center gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#E6F4EA] text-green-800">
                ✓ 100% Free & Transparent AI Governance
              </span>
            </div>
            <p>© 2026 SahayakAI • Empowering India with AI-Driven Scheme Discovery</p>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
