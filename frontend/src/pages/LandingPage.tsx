import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MessageSquare, CheckCircle2, ArrowRight, FileText, Sparkles, Check } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isHindi = i18n.language === 'hi';

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section - 2-Column Layout */}
      <section className="pt-8 sm:pt-14 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Action Controls */}
          <div className="lg:col-span-7 space-y-7 text-left">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#1A1A1A] leading-[1.15]">
              Discover <br className="hidden sm:inline" />
              Government <br className="hidden sm:inline" />
              Schemes <span className="text-[#C84B26]">Made for You</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed">
              Answer a few simple questions and instantly discover every central and state government scheme you qualify for — in plain language, with step-by-step guidance.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                to="/eligibility"
                className="px-7 py-3.5 rounded-2xl bg-[#C84B26] text-white font-bold text-base shadow-lg shadow-[#C84B26]/20 hover:bg-[#B33D1C] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Check My Eligibility</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                to="/chat"
                className="px-6 py-3.5 rounded-2xl bg-white border border-[#E5E0D8] text-gray-800 font-semibold text-base hover:bg-gray-50 shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 text-[#C84B26]" />
                <span>Ask AI</span>
              </Link>
            </div>

            {/* Checkmark Highlights */}
            <div className="pt-6 flex flex-wrap items-center gap-y-3 gap-x-6 text-xs sm:text-sm font-semibold text-gray-700">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#E6F4EA] flex items-center justify-center text-[#166534]">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span>15+ Government Schemes</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#E6F4EA] flex items-center justify-center text-[#166534]">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span>4 Languages Supported</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#E6F4EA] flex items-center justify-center text-[#166534]">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span>100% Free to Use</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Floating Eligibility Card Preview */}
          <div className="lg:col-span-5 relative">
            <div className="bg-white border border-[#E5E0D8] rounded-3xl p-6 sm:p-7 shadow-xl space-y-5 relative">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FBE6DC] flex items-center justify-center text-[#C84B26]">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">SahayakAI</h3>
                    <p className="text-xs text-gray-500">Scheme Eligibility Report</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E6F4EA] text-[#166534] text-xs font-bold">
                  9 Matched
                </span>
              </div>

              {/* Preview Items */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF8F5] border border-[#F0EBE1]">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">🌾</span>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">PM Kisan Samman Nidhi</h4>
                      <p className="text-[11px] text-gray-500">Agriculture</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#E6F4EA] text-[#166534] text-[11px] font-bold">
                    ₹6,000/year
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF8F5] border border-[#F0EBE1]">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">🏥</span>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">Ayushman Bharat PM-JAY</h4>
                      <p className="text-[11px] text-gray-500">Health</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#E6F4EA] text-[#166534] text-[11px] font-bold">
                    ₹5 lakh cover
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF8F5] border border-[#F0EBE1]">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">🏠</span>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">PMAY Gramin</h4>
                      <p className="text-[11px] text-gray-500">Housing</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#E6F4EA] text-[#166534] text-[11px] font-bold">
                    ₹1.2 lakh
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF8F5] border border-[#F0EBE1]">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">🍳</span>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">PM Ujjwala Yojana</h4>
                      <p className="text-[11px] text-gray-500">Women</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#E6F4EA] text-[#166534] text-[11px] font-bold">
                    Free LPG
                  </span>
                </div>
              </div>

              {/* Floating Bottom Badge */}
              <div className="absolute -bottom-4 right-4 px-4 py-2 rounded-full bg-[#C84B26] text-white text-xs font-bold shadow-lg flex items-center gap-1.5">
                <span>Free • Instant • Accurate</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Feature Cards Grid (Clean Warm Light Aesthetic) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Eligibility Check */}
          <Link
            to="/eligibility"
            className="glass-card p-8 rounded-3xl space-y-4 hover:border-[#C84B26]/40 hover:-translate-y-1.5 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FBE6DC] border border-[#F7CFBF] flex items-center justify-center text-[#C84B26] group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#C84B26] transition-colors">
                {isHindi ? '1. नियम-आधारित निष्पक्ष पात्रता' : '1. Deterministic Eligibility Check'}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {isHindi 
                  ? 'आयु, आय, लिंग, श्रेणी और व्यवसाय के आधार पर आपकी पात्रता का 100% सटीक मूल्यांकन।' 
                  : '100% deterministic rule-based matching based on your age, income ceiling, state, category, and occupation.'}
              </p>
            </div>
            <div className="pt-4 flex items-center gap-2 text-xs font-bold text-[#C84B26] group-hover:translate-x-1 transition-transform">
              <span>{t('hero.checkBtn')}</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* Card 2: RAG AI Assistant */}
          <Link
            to="/chat"
            className="glass-card p-8 rounded-3xl space-y-4 hover:border-[#C84B26]/40 hover:-translate-y-1.5 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FBE6DC] border border-[#F7CFBF] flex items-center justify-center text-[#C84B26] group-hover:scale-110 transition-transform">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#C84B26] transition-colors">
                {isHindi ? '2. RAG द्वारा एआई सहायक चैट' : '2. RAG AI Assistant'}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {isHindi
                  ? 'सरकारी योजना के दस्तावेजों से सीधे उद्धरणों के साथ अपनी पसंदीदा भाषा में उत्तर प्राप्त करें।'
                  : 'Get grounded answers referencing real scheme documents using vector retrieval and Gemini AI.'}
              </p>
            </div>
            <div className="pt-4 flex items-center gap-2 text-xs font-bold text-[#C84B26] group-hover:translate-x-1 transition-transform">
              <span>{t('hero.askAiBtn')}</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* Card 3: All Schemes & Application Guidance */}
          <Link
            to="/schemes"
            className="glass-card p-8 rounded-3xl space-y-4 hover:border-[#C84B26]/40 hover:-translate-y-1.5 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FBE6DC] border border-[#F7CFBF] flex items-center justify-center text-[#C84B26] group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#C84B26] transition-colors">
                {isHindi ? '3. स्पष्ट दस्तावेज और आवेदन प्रक्रिया' : '3. Simple Application Guidance'}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {isHindi
                  ? 'आवश्यक दस्तावेजों की चेकलिस्ट और चरण-दर-चरण आवेदन निर्देश, सीधे पोर्टल लिंक के साथ।'
                  : 'Clear checklist of needed documents, step-by-step instructions, and direct official portal links.'}
              </p>
            </div>
            <div className="pt-4 flex items-center gap-2 text-xs font-bold text-[#C84B26] group-hover:translate-x-1 transition-transform">
              <span>{t('nav.schemes')}</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
};
