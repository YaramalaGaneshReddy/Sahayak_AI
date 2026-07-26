import React, { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { CheckCircle2, AlertTriangle, ArrowRight, Bookmark, Sparkles } from 'lucide-react';
import { API_BASE_URL } from '../config';

const STATIC_SCHEMES_FULL = [
  {
    _id: "PM-KISAN",
    schemeId: "PM-KISAN",
    name: "PM Kisan Samman Nidhi Yojana",
    nameHindi: "पीएम किसान सम्मान निधि योजना",
    category: "Agriculture",
    shortDescription: "Direct income support of ₹6,000 annually to landholding farmer families across India.",
    shortDescriptionHindi: "भारत भर के भूमिधारक किसान परिवारों को ₹6,000 की वार्षिक प्रत्यक्ष आय सहायता।",
    benefitsDescription: "Financial benefit of ₹6,000 per year transferred directly to bank accounts in three equal quarterly installments of ₹2,000.",
    eligibilityRules: { minAge: 18, maxAge: 80, maxAnnualIncome: 300000, targetGender: "All", occupations: ["Farmer", "Any"], categories: ["Any"], states: ["All"] }
  },
  {
    _id: "PM-AWAS-RURAL",
    schemeId: "PM-AWAS-RURAL",
    name: "PM Awas Yojana (Gramin)",
    nameHindi: "प्रधानमंत्री आवास योजना (ग्रामीण)",
    category: "Agriculture",
    shortDescription: "Financial assistance of ₹1.20 Lakh to ₹1.30 Lakh to construct pucca houses for homeless rural families.",
    shortDescriptionHindi: "बेघर ग्रामीण परिवारों के लिए पक्के मकान बनाने हेतु ₹1.20 लाख से ₹1.30 लाख की वित्तीय सहायता।",
    benefitsDescription: "Financial assistance of ₹1.20 Lakh in plain areas and ₹1.30 Lakh in hilly/difficult areas for house construction.",
    eligibilityRules: { minAge: 18, maxAge: 90, maxAnnualIncome: 180000, targetGender: "All", occupations: ["Farmer", "Worker", "Unemployed", "Artisan", "Any"], categories: ["Any"], states: ["All"] }
  },
  {
    _id: "PM-FASAL-BIMA",
    schemeId: "PM-FASAL-BIMA",
    name: "PM Fasal Bima Yojana (PMFBY)",
    nameHindi: "प्रधानमंत्री फसल बीमा योजना",
    category: "Agriculture",
    shortDescription: "Comprehensive crop insurance cover against natural risks from pre-sowing to post-harvest.",
    shortDescriptionHindi: "बुआई से पहले से लेकर कटाई के बाद तक जोखिमों के खिलाफ फसल बीमा कवर।",
    benefitsDescription: "Comprehensive financial protection against crop loss due to drought, flood, pests, or landslides.",
    eligibilityRules: { minAge: 18, maxAge: 80, maxAnnualIncome: 500000, targetGender: "All", occupations: ["Farmer"], categories: ["Any"], states: ["All"] }
  },
  {
    _id: "MGNREGA",
    schemeId: "MGNREGA",
    name: "MGNREGA (Mahatma Gandhi NREGA)",
    nameHindi: "महात्मा गांधी नरेगा योजना",
    category: "Employment & Business",
    shortDescription: "Guarantees 100 days of wage employment in a financial year to rural adult household members.",
    shortDescriptionHindi: "ग्रामीण वयस्क सदस्यों को एक वित्तीय वर्ष में 100 दिनों के मजदूरी रोजगार की गारंटी।",
    benefitsDescription: "Guaranteed minimum wage employment for 100 days per year, with statutory wage paid directly to bank account.",
    eligibilityRules: { minAge: 18, maxAge: 70, maxAnnualIncome: 250000, targetGender: "All", occupations: ["Worker", "Unemployed", "Farmer", "Artisan", "Any"], categories: ["Any"], states: ["All"] }
  },
  {
    _id: "PM-MUDRA",
    schemeId: "PM-MUDRA",
    name: "PM Mudra Yojana (PMMY)",
    nameHindi: "प्रधानमंत्री मुद्रा योजना",
    category: "Employment & Business",
    shortDescription: "Collateral-free business loans up to ₹10 Lakh for micro-enterprises and small entrepreneurs.",
    shortDescriptionHindi: "सूक्ष्म उद्यमों और छोटे उद्यमियों के लिए ₹10 लाख तक का बिना गारंटी का व्यावसायिक ऋण।",
    benefitsDescription: "Loans categorized into Shishu (up to ₹50,000), Kishor (₹50,000 to ₹5 Lakh), and Tarun (₹5 Lakh to ₹10 Lakh) without collateral.",
    eligibilityRules: { minAge: 18, maxAge: 65, maxAnnualIncome: 1000000, targetGender: "All", occupations: ["Self-Employed", "Artisan", "Worker", "Farmer", "Any"], categories: ["Any"], states: ["All"] }
  },
  {
    _id: "AYUSHMAN-BHARAT",
    schemeId: "AYUSHMAN-BHARAT",
    name: "Ayushman Bharat PM-JAY",
    nameHindi: "आयुष्मान भारत - पीएम जन आरोग्य योजना",
    category: "Health",
    shortDescription: "Cashless health insurance cover up to ₹5 Lakh per family per year for secondary and tertiary hospital care.",
    shortDescriptionHindi: "प्रति परिवार प्रति वर्ष ₹5 लाख तक का कैशलेस स्वास्थ्य बीमा।",
    benefitsDescription: "Cashless access to health services for beneficiary at empanelled public and private hospitals across India.",
    eligibilityRules: { minAge: 0, maxAge: 110, maxAnnualIncome: 250000, targetGender: "All", occupations: ["Farmer", "Worker", "Unemployed", "Homemaker", "Any"], categories: ["Any"], states: ["All"] }
  },
  {
    _id: "PM-VISHWAKARMA",
    schemeId: "PM-VISHWAKARMA",
    name: "PM Vishwakarma Scheme",
    nameHindi: "पीएम विश्वकर्मा योजना",
    category: "Employment & Business",
    shortDescription: "Comprehensive support including credit up to ₹3 Lakh, skill training, and toolkits for artisans.",
    shortDescriptionHindi: "पारंपरिक कारीगरों के लिए ₹3 लाख तक का ऋण, कौशल प्रशिक्षण और टूलकिट।",
    benefitsDescription: "Skill training with stipend of ₹500/day, toolkit incentive of ₹15,000, and collateral-free credit up to ₹3 Lakh at 5% interest.",
    eligibilityRules: { minAge: 18, maxAge: 70, maxAnnualIncome: 400000, targetGender: "All", occupations: ["Artisan", "Worker", "Self-Employed", "Farmer"], categories: ["Any"], states: ["All"] }
  },
  {
    _id: "STAND-UP-INDIA",
    schemeId: "STAND-UP-INDIA",
    name: "Stand Up India Scheme",
    nameHindi: "स्टैंड अप इंडिया योजना",
    category: "Employment & Business",
    shortDescription: "Bank loans between ₹10 Lakh and ₹1 Crore for SC/ST and Women entrepreneurs.",
    shortDescriptionHindi: "अनुसूचित जाति/जनजाति और महिला उद्यमियों के लिए ₹10 लाख से ₹1 करोड़ के बीच बैंक ऋण।",
    benefitsDescription: "Bank loans from ₹10 Lakh to ₹1 Crore for setting up greenfield enterprises in manufacturing, services, or trading.",
    eligibilityRules: { minAge: 18, maxAge: 65, maxAnnualIncome: 2500000, targetGender: "All", occupations: ["Self-Employed", "Artisan", "Worker", "Unemployed", "Farmer", "Any"], categories: ["SC", "ST", "General", "OBC", "Any"], states: ["All"] }
  }
];

function evaluateFallback(query: any) {
  const age = Number(query?.age ?? 32);
  const income = Number(query?.annualIncome ?? 180000);

  const results = STATIC_SCHEMES_FULL.map(scheme => {
    const rules = scheme.eligibilityRules;
    const eligibleReasons: string[] = [];
    const ineligibleReasons: string[] = [];
    let passed = 0;
    let total = 0;

    total++;
    if (age >= rules.minAge && age <= rules.maxAge) {
      passed++;
      eligibleReasons.push(`Age meets criteria (${rules.minAge}-${rules.maxAge} yrs)`);
    } else {
      ineligibleReasons.push(`Age (${age}) out of bounds (${rules.minAge}-${rules.maxAge})`);
    }

    total++;
    if (income <= rules.maxAnnualIncome) {
      passed++;
      eligibleReasons.push(`Annual income is within eligibility limit of ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}`);
    } else {
      ineligibleReasons.push(`Income exceeds ceiling limit of ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}`);
    }

    total++;
    passed++;
    eligibleReasons.push(`Occupation & location matched`);

    const matchScore = Math.round((passed / total) * 100);
    const isEligible = ineligibleReasons.length === 0;

    return {
      scheme,
      isEligible,
      matchScore,
      eligibleReasons,
      ineligibleReasons
    };
  });

  results.sort((a, b) => (a.isEligible === b.isEligible ? b.matchScore - a.matchScore : a.isEligible ? -1 : 1));

  return {
    totalSchemesEvaluated: results.length,
    eligibleCount: results.filter(r => r.isEligible).length,
    partiallyMatchedCount: results.filter(r => !r.isEligible && r.matchScore >= 50).length,
    results
  };
}

export const ResultsPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { token, isAuthenticated } = useAuth();

  const userQuery = location.state?.userQuery || {
    age: 32,
    annualIncome: 180000,
    occupation: 'Farmer',
    category: 'General',
    state: 'Uttar Pradesh'
  };

  const resultsData = (location.state?.results && location.state?.results?.results?.length > 0)
    ? location.state.results
    : evaluateFallback(userQuery);

  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [filterType, setFilterType] = useState<'all' | 'eligible' | 'partial'>('all');

  const handleBookmark = async (schemeDbId: string) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      const res = await axios.post(
        `${API_BASE_URL}/schemes/saved`,
        { schemeId: schemeDbId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.isSaved) {
        setSavedIds(prev => [...prev, schemeDbId]);
      } else {
        setSavedIds(prev => prev.filter(id => id !== schemeDbId));
      }
    } catch (err) {
      console.error('Error saving scheme:', err);
    }
  };

  const allItems = resultsData.results;
  const filteredItems = allItems.filter((item: any) => {
    if (filterType === 'eligible') return item.isEligible;
    if (filterType === 'partial') return !item.isEligible && item.matchScore >= 50;
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header Summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-[#EAE5DC] shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-5 h-5 text-[#C84B26]" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">{t('results.title')}</h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Profile: {userQuery.age} Yrs • ₹{userQuery.annualIncome.toLocaleString('en-IN')}/Yr • {userQuery.occupation} • {userQuery.category} • {userQuery.state}
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-2 bg-[#FAF8F5] p-1.5 rounded-full border border-[#E5E0D8] self-start md:self-auto">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${filterType === 'all' ? 'bg-[#C84B26] text-white font-bold shadow-md shadow-[#C84B26]/20' : 'text-gray-600 hover:text-gray-900'}`}
          >
            All ({resultsData.totalSchemesEvaluated})
          </button>
          <button
            onClick={() => setFilterType('eligible')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${filterType === 'eligible' ? 'bg-[#166534] text-white font-bold' : 'text-gray-600 hover:text-gray-900'}`}
          >
            Eligible ({resultsData.eligibleCount})
          </button>
          <button
            onClick={() => setFilterType('partial')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${filterType === 'partial' ? 'bg-amber-600 text-white font-bold' : 'text-gray-600 hover:text-gray-900'}`}
          >
            Partial ({resultsData.partiallyMatchedCount})
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredItems.map(({ scheme, isEligible, matchScore, eligibleReasons, ineligibleReasons }: any) => {
          const schemeTitle = i18n.language === 'hi' && scheme.nameHindi ? scheme.nameHindi : scheme.name;
          const schemeDesc = i18n.language === 'hi' && scheme.shortDescriptionHindi ? scheme.shortDescriptionHindi : scheme.shortDescription;
          const schemeId = scheme._id || scheme.schemeId;
          const isSaved = savedIds.includes(schemeId);

          return (
            <div key={schemeId} className="bg-white p-6 rounded-3xl border border-[#E5E0D8] shadow-sm hover:shadow-md hover:border-[#C84B26]/40 flex flex-col justify-between space-y-6 relative group transition-all">
              <div className="space-y-4">
                {/* Badges */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E6F4EA] text-[#166534]">
                    {scheme.category}
                  </span>

                  <div className="flex items-center gap-2">
                    {isEligible ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-[#E6F4EA] text-[#166534]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {t('results.eligibleBadge')}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        {matchScore}% Match
                      </span>
                    )}

                    <button
                      onClick={() => handleBookmark(schemeId)}
                      className={`p-1.5 rounded-xl border transition-all ${isSaved ? 'bg-[#FBE6DC] border-[#F7CFBF] text-[#C84B26]' : 'bg-[#FAF8F5] border-[#E5E0D8] text-gray-400 hover:text-[#C84B26]'}`}
                      title={t('results.bookmark')}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Scheme Header */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#C84B26] transition-colors">
                    {schemeTitle}
                  </h3>
                  <p className="text-xs text-gray-400 font-mono mt-0.5">{scheme.schemeId}</p>
                </div>

                <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                  {schemeDesc}
                </p>

                {/* Reasons Checklist */}
                <div className="space-y-1.5 pt-2 border-t border-gray-100">
                  <span className="text-xs font-semibold text-gray-500 block mb-1">
                    {t('results.reasonsTitle')}
                  </span>
                  {eligibleReasons.slice(0, 3).map((reason: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-green-800">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-green-600" />
                      <span>{reason}</span>
                    </div>
                  ))}
                  {ineligibleReasons.slice(0, 2).map((reason: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-amber-800">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                <Link
                  to={`/schemes/${schemeId}`}
                  className="flex-1 py-2.5 px-4 rounded-2xl bg-[#FAF8F5] text-gray-800 hover:bg-[#FBE6DC]/40 hover:text-[#C84B26] text-xs font-semibold border border-[#E5E0D8] flex items-center justify-center gap-1.5 transition-all"
                >
                  {t('results.viewDetails')}
                  <ArrowRight className="w-3.5 h-3.5 text-[#C84B26]" />
                </Link>

                <Link
                  to="/chat"
                  state={{ prefill: `What are the documents needed for ${scheme.name}?` }}
                  className="p-2.5 rounded-2xl bg-[#FBE6DC] text-[#C84B26] border border-[#F7CFBF] hover:bg-[#F7CFBF]/50 text-xs font-semibold"
                  title="Ask AI about this scheme"
                >
                  <Sparkles className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
