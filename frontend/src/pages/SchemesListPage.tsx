import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Search, ArrowRight, Sparkles } from 'lucide-react';
import { API_BASE_URL } from '../config';

const STATIC_SCHEMES = [
  {
    _id: "PM-KISAN",
    schemeId: "PM-KISAN",
    name: "PM Kisan Samman Nidhi Yojana",
    nameHindi: "पीएम किसान सम्मान निधि योजना",
    category: "Agriculture",
    shortDescription: "Direct income support of ₹6,000 annually to landholding farmer families across India.",
    shortDescriptionHindi: "भारत भर के भूमिधारक किसान परिवारों को ₹6,000 की वार्षिक प्रत्यक्ष आय सहायता।"
  },
  {
    _id: "PM-UJJWALA",
    schemeId: "PM-UJJWALA",
    name: "PM Ujjwala Yojana 2.0",
    nameHindi: "प्रधानमंत्री उज्ज्वला योजना 2.0",
    category: "Women Empowerment",
    shortDescription: "Free LPG gas connections along with first refill and stove to adult women from BPL households.",
    shortDescriptionHindi: "बीपीएल परिवारों की वयस्क महिलाओं को पहले रिफिल और चूल्हे के साथ मुफ्त एलपीजी गैस कनेक्शन।"
  },
  {
    _id: "AYUSHMAN-BHARAT",
    schemeId: "AYUSHMAN-BHARAT",
    name: "Ayushman Bharat PM-JAY",
    nameHindi: "आयुष्मान भारत - पीएम जन आरोग्य योजना",
    category: "Health",
    shortDescription: "Cashless health insurance cover up to ₹5 Lakh per family per year for secondary and tertiary hospital care.",
    shortDescriptionHindi: "माध्यमिक और तृतीयक अस्पताल देखभाल के लिए प्रति परिवार प्रति वर्ष ₹5 लाख तक का कैशलेस स्वास्थ्य बीमा।"
  },
  {
    _id: "PM-AWAS-RURAL",
    schemeId: "PM-AWAS-RURAL",
    name: "PM Awas Yojana (Gramin)",
    nameHindi: "प्रधानमंत्री आवास योजना (ग्रामीण)",
    category: "Agriculture",
    shortDescription: "Financial assistance of ₹1.20 Lakh to ₹1.30 Lakh to construct pucca houses for homeless rural families.",
    shortDescriptionHindi: "बेघर ग्रामीण परिवारों के लिए पक्के मकान बनाने हेतु ₹1.20 लाख से ₹1.30 लाख की वित्तीय सहायता।"
  },
  {
    _id: "SUKANYA-SAMRIDDHI",
    schemeId: "SUKANYA-SAMRIDDHI",
    name: "Sukanya Samriddhi Yojana (SSY)",
    nameHindi: "सुकन्या समृद्धि योजना",
    category: "Women Empowerment",
    shortDescription: "High-interest government savings scheme for girl children with tax benefits under Section 80C.",
    shortDescriptionHindi: "धारा 80सी के तहत कर लाभ के साथ बालिकाओं के लिए उच्च ब्याज वाली सरकारी बचत योजना।"
  },
  {
    _id: "MGNREGA",
    schemeId: "MGNREGA",
    name: "MGNREGA (Mahatma Gandhi NREGA)",
    nameHindi: "महात्मा गांधी नरेगा योजना",
    category: "Employment & Business",
    shortDescription: "Guarantees 100 days of wage employment in a financial year to rural adult household members.",
    shortDescriptionHindi: "अकुशल शारीरिक कार्य करने के इच्छुक ग्रामीण वयस्क सदस्यों को एक वित्तीय वर्ष में 100 दिनों के मजदूरी रोजगार की गारंटी।"
  },
  {
    _id: "ATAL-PENSION",
    schemeId: "ATAL-PENSION",
    name: "Atal Pension Yojana (APY)",
    nameHindi: "अटल पेंशन योजना",
    category: "Senior Citizen",
    shortDescription: "Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60 for unorganized sector workers.",
    shortDescriptionHindi: "असंगठित क्षेत्र के श्रमिकों के लिए 60 वर्ष की आयु के बाद ₹1,000 से ₹5,000 की गारंटीकृत मासिक पेंशन।"
  },
  {
    _id: "PM-MUDRA",
    schemeId: "PM-MUDRA",
    name: "PM Mudra Yojana (PMMY)",
    nameHindi: "प्रधानमंत्री मुद्रा योजना",
    category: "Employment & Business",
    shortDescription: "Collateral-free business loans up to ₹10 Lakh for micro-enterprises and small entrepreneurs.",
    shortDescriptionHindi: "सूक्ष्म उद्यमों और छोटे उद्यमियों के लिए ₹10 लाख तक का बिना गारंटी का व्यावसायिक ऋण।"
  },
  {
    _id: "PM-MATRU-VANDANA",
    schemeId: "PM-MATRU-VANDANA",
    name: "PM Matru Vandana Yojana (PMMVY)",
    nameHindi: "प्रधानमंत्री मातृ वंदना योजना",
    category: "Women Empowerment",
    shortDescription: "Maternity financial benefit of ₹5,000 for pregnant women and lactating mothers for first live child.",
    shortDescriptionHindi: "गर्भवती महिलाओं और स्तनपान कराने वाली माताओं के लिए पहले जीवित बच्चे पर ₹5,000 का मातृत्व वित्तीय लाभ।"
  },
  {
    _id: "POST-MATRIC-SCHOLARSHIP",
    schemeId: "POST-MATRIC-SCHOLARSHIP",
    name: "Post-Matric Scholarship for SC/ST/OBC",
    nameHindi: "उत्तर-मैट्रिक छात्रवृत्ति (एससी/एसटी/ओबीसी)",
    category: "Education",
    shortDescription: "Financial assistance covering tuition fees and maintenance allowance for post-secondary students.",
    shortDescriptionHindi: "उच्च शिक्षा प्राप्त कर रहे छात्रों के लिए शिक्षण शुल्क और रखरखाव भत्ते को कवर करने वाली वित्तीय सहायता।"
  },
  {
    _id: "IGNOAPS",
    schemeId: "IGNOAPS",
    name: "Indira Gandhi National Old Age Pension Scheme",
    nameHindi: "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना",
    category: "Senior Citizen",
    shortDescription: "Monthly pension support for BPL senior citizens aged 60 years and above.",
    shortDescriptionHindi: "60 वर्ष और उससे अधिक आयु के बीपीएल वरिष्ठ नागरिकों के लिए मासिक पेंशन सहायता।"
  },
  {
    _id: "PM-VISHWAKARMA",
    schemeId: "PM-VISHWAKARMA",
    name: "PM Vishwakarma Scheme",
    nameHindi: "पीएम विश्वकर्मा योजना",
    category: "Employment & Business",
    shortDescription: "Comprehensive support including credit up to ₹3 Lakh, skill training, and toolkits for artisans.",
    shortDescriptionHindi: "पारंपरिक कारीगरों और शिल्पकारों के लिए ₹3 लाख तक का ऋण, कौशल प्रशिक्षण और टूलकिट सहित व्यापक सहायता।"
  },
  {
    _id: "STAND-UP-INDIA",
    schemeId: "STAND-UP-INDIA",
    name: "Stand Up India Scheme",
    nameHindi: "स्टैंड अप इंडिया योजना",
    category: "Employment & Business",
    shortDescription: "Bank loans between ₹10 Lakh and ₹1 Crore for SC/ST and Women entrepreneurs.",
    shortDescriptionHindi: "नया उद्यम स्थापित करने वाली अनुसूचित जाति/अनुसूचित जनजाति और महिला उद्यमियों के लिए ₹10 लाख से ₹1 करोड़ के बीच बैंक ऋण।"
  },
  {
    _id: "PM-FASAL-BIMA",
    schemeId: "PM-FASAL-BIMA",
    name: "PM Fasal Bima Yojana (PMFBY)",
    nameHindi: "प्रधानमंत्री फसल बीमा योजना",
    category: "Agriculture",
    shortDescription: "Comprehensive crop insurance cover against non-preventable natural risks from pre-sowing to post-harvest.",
    shortDescriptionHindi: "बुआई से पहले से लेकर कटाई के बाद तक गैर-रोकथाम योग्य प्राकृतिक जोखिमों के खिलाफ व्यापक फसल बीमा कवर।"
  },
  {
    _id: "PM-POSHAN",
    schemeId: "PM-POSHAN",
    name: "PM POSHAN Scheme (Mid-Day Meal)",
    nameHindi: "पीएम पोषण योजना (मध्याह्न भोजन)",
    category: "Education",
    shortDescription: "Free nutritious cooked meals provided daily to government school students in Primary and Upper Primary classes.",
    shortDescriptionHindi: "प्राथमिक और उच्च प्राथमिक कक्षाओं के सरकारी स्कूल के छात्रों को प्रतिदिन मुफ्त पौष्टिक पका हुआ भोजन।"
  }
];

export const SchemesListPage: React.FC = () => {
  const { i18n } = useTranslation();
  const [schemes, setSchemes] = useState<any[]>(STATIC_SCHEMES);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const CATEGORIES = [
    'All',
    'Agriculture',
    'Education',
    'Health',
    'Women Empowerment',
    'Senior Citizen',
    'Employment & Business'
  ];

  const fetchSchemes = async () => {
    let sourceData = STATIC_SCHEMES;
    try {
      const res = await axios.get(`${API_BASE_URL}/schemes`, { timeout: 2000 });
      if (res.data?.schemes?.length > 0) {
        sourceData = res.data.schemes;
      }
    } catch (err) {
      // Fallback to STATIC_SCHEMES seamlessly
    }

    let filtered = [...sourceData];

    if (selectedCategory && selectedCategory !== 'All') {
      const catTarget = selectedCategory.toLowerCase().trim();
      filtered = filtered.filter((s: any) => 
        s.category && s.category.toLowerCase().trim() === catTarget
      );
    }

    if (search && search.trim()) {
      const q = search.toLowerCase().trim();
      filtered = filtered.filter((s: any) => 
        (s.name && s.name.toLowerCase().includes(q)) || 
        (s.shortDescription && s.shortDescription.toLowerCase().includes(q)) ||
        (s.category && s.category.toLowerCase().includes(q)) ||
        (s.schemeId && s.schemeId.toLowerCase().includes(q))
      );
    }

    setSchemes(filtered);
    setLoading(false);
  };

  useEffect(() => {
    fetchSchemes();
  }, [selectedCategory]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchSchemes();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#EAE5DC] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-[#C84B26]" />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Directory of Government Schemes</h1>
            </div>
            <p className="text-xs sm:text-sm text-gray-600">Browse and search central and state welfare programs</p>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search scheme name..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-2xl bg-[#FAF8F5] border border-[#E5E0D8] text-gray-900 text-xs focus:outline-none focus:border-[#C84B26] w-48 sm:w-64"
              />
            </div>
            <button type="submit" className="px-4 py-2 rounded-2xl bg-[#C84B26] hover:bg-[#B33D1C] text-white font-bold text-xs shadow-md shadow-[#C84B26]/20 transition-all">
              Search
            </button>
          </form>
        </div>

        {/* Categories Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat === 'All' ? '' : cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                (cat === 'All' && !selectedCategory) || selectedCategory === cat
                  ? 'bg-[#C84B26] text-white font-bold shadow-md shadow-[#C84B26]/20'
                  : 'bg-[#FAF8F5] text-gray-700 hover:text-gray-900 border border-[#E5E0D8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-gray-500 text-sm">Loading schemes directory...</div>
      ) : schemes.length === 0 ? (
        <div className="py-16 text-center text-gray-500 text-sm">No matching schemes found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schemes.map((scheme: any) => {
            const title = i18n.language === 'hi' && scheme.nameHindi ? scheme.nameHindi : scheme.name;
            const desc = i18n.language === 'hi' && scheme.shortDescriptionHindi ? scheme.shortDescriptionHindi : scheme.shortDescription;

            return (
              <div key={scheme._id} className="bg-white p-6 rounded-3xl border border-[#E5E0D8] shadow-sm hover:shadow-md hover:border-[#C84B26]/40 space-y-4 flex flex-col justify-between transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E6F4EA] text-[#166534]">
                      {scheme.category}
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">{scheme.schemeId}</span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                  <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">{desc}</p>
                </div>

                <Link
                  to={`/schemes/${scheme._id || scheme.schemeId}`}
                  className="w-full py-2.5 rounded-2xl bg-[#FAF8F5] text-gray-800 text-xs font-semibold border border-[#E5E0D8] hover:border-[#C84B26]/40 hover:bg-[#FBE6DC]/30 hover:text-[#C84B26] flex items-center justify-center gap-1.5 transition-colors"
                >
                  View Details & Documents
                  <ArrowRight className="w-3.5 h-3.5 text-[#C84B26]" />
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
