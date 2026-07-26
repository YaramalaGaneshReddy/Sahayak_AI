import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

export const INDIAN_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া' },
  { code: 'mai', name: 'Maithili', nativeName: 'मैथिली' },
  { code: 'sat', name: 'Santali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ' },
  { code: 'ks', name: 'Kashmiri', nativeName: 'कॉशुर' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली' },
  { code: 'kok', name: 'Konkani', nativeName: 'कोंकणी' },
  { code: 'doi', name: 'Dogri', nativeName: 'डोगरी' },
  { code: 'mni', name: 'Manipuri', nativeName: 'ꯃꯤꯇꯩꯂꯣꯟ' },
  { code: 'brx', name: 'Bodo', nativeName: 'बड़ो' },
  { code: 'sa', name: 'Sanskrit', nativeName: 'संस्कृतम्' }
];

const defaultEn = {
  brand: "SahayakAI",
  tagline: "Empowering Every Indian Citizen with Welfare Scheme Access",
  nav: {
    home: "Home",
    eligibility: "Check Eligibility",
    schemes: "All Schemes",
    chat: "AI Assistant",
    saved: "Saved Schemes",
    login: "Login",
    register: "Register",
    logout: "Logout"
  },
  hero: {
    title: "Discover Indian Government Schemes You Are Eligible For",
    subtitle: "A smart, simple, and AI-powered portal for rural and semi-urban citizens to get clear benefits, required documents, and instant guidance across Indian languages.",
    checkBtn: "Check My Eligibility",
    askAiBtn: "Ask AI Assistant"
  },
  form: {
    title: "Scheme Eligibility Finder",
    subtitle: "Fill in your details below for an instant rule-based match.",
    step1: "Personal Details",
    step2: "Income & Category",
    step3: "Occupation & Location",
    ageLabel: "Your Age (Years)",
    incomeLabel: "Annual Family Income (₹)",
    genderLabel: "Gender",
    stateLabel: "State / Union Territory",
    occupationLabel: "Primary Occupation",
    categoryLabel: "Social Category",
    areaLabel: "Area of Residence",
    rural: "Rural (Village)",
    urban: "Urban (City)",
    next: "Next Step",
    prev: "Previous",
    submit: "Find Eligible Schemes",
    female: "Female",
    male: "Male",
    other: "Other",
    genderAll: "All / Gender Neutral"
  },
  results: {
    title: "Schemes You May Be Eligible For",
    eligibleBadge: "100% Eligible",
    partialBadge: "Partial Match",
    reasonsTitle: "Why You Match:",
    viewDetails: "View Scheme Details",
    bookmark: "Save Scheme",
    bookmarked: "Saved",
    noResults: "No exact matching schemes found."
  },
  detail: {
    overview: "Overview & Benefits",
    eligibility: "Eligibility Rules",
    documents: "Documents Required",
    howToApply: "How to Apply",
    officialLink: "Visit Official Government Portal",
    backToResults: "Back to Results"
  },
  chat: {
    title: "SahayakAI Multilingual AI Assistant",
    placeholder: "Ask anything in your preferred language...",
    send: "Send",
    citations: "Referenced Schemes:",
    disclaimer: "Answers are AI-generated based on official government scheme documents."
  }
};

const createTranslation = (override: any) => {
  return {
    translation: {
      ...defaultEn,
      ...override,
      nav: { ...defaultEn.nav, ...(override?.nav || {}) },
      hero: { ...defaultEn.hero, ...(override?.hero || {}) },
      form: { ...defaultEn.form, ...(override?.form || {}) },
      results: { ...defaultEn.results, ...(override?.results || {}) },
      detail: { ...defaultEn.detail, ...(override?.detail || {}) },
      chat: { ...defaultEn.chat, ...(override?.chat || {}) }
    }
  };
};

const resources: Record<string, any> = {
  en: createTranslation({}),
  te: createTranslation({
    brand: "సహాయక్ AI (SahayakAI)",
    nav: {
      home: "హోమ్",
      eligibility: "అర్హతను తనిఖీ చేయండి",
      schemes: "అన్ని పథకాలు",
      chat: "AI సహాయకుడు",
      saved: "భద్రపరిచిన పథకాలు",
      login: "లాగిన్",
      register: "రిజిస్టర్",
      logout: "లాగౌట్"
    },
    hero: {
      title: "మీకు అర్హత ఉన్న భారత ప్రభుత్వ పథకాలను కనుగొనండి",
      subtitle: "గ్రామీణ మరియు పట్టణ పౌరులకు స్పష్టమైన ప్రయోజనాలు, పత్రాలు మరియు తక్షణ మార్గదర్శకత్వం పొందడానికి AI-ఆధారిత పోర్టల్.",
      checkBtn: "నా అర్హతను తనిఖీ చేయండి",
      askAiBtn: "AI సహాయకుడిని అడగండి"
    },
    form: {
      title: "పథకం అర్హత శోధన",
      subtitle: "ఖచ్చితమైన ఫలితాల కోసం మీ వివరాలను నింపండి.",
      step1: "వ్యక్తిగత వివరాలు",
      step2: "ఆదాయం మరియు వర్గం",
      step3: "వృత్తి మరియు ప్రాంతం",
      ageLabel: "మీ వయస్సు (సంవత్సరాలు)",
      incomeLabel: "వార్షిక కుటుంబ ఆదాయం (₹)",
      genderLabel: "లింగం",
      stateLabel: "రాష్ట్రం / కేంద్రపాలిత ప్రాంతం",
      occupationLabel: "ముఖ్య వృత్తి",
      categoryLabel: "సామాజిక వర్గం",
      areaLabel: "నివాస ప్రాంతం",
      rural: "గ్రామీణ ప్రాంతం (గ్రామం)",
      urban: "పట్టణ ప్రాంతం (నగరం)",
      next: "తరువాతి దశ",
      prev: "మునుపటి దశ",
      submit: "అర్హత ఉన్న పథకాలను కనుగొనండి",
      female: "స్త్రీ",
      male: "పురుషుడు",
      other: "ఇతర",
      genderAll: "అందరూ / తటస్థ లింగం"
    },
    results: {
      title: "మీరు అర్హులైన పథకాలు",
      eligibleBadge: "100% అర్హులు",
      partialBadge: "పాక్షిక అర్హత",
      reasonsTitle: "మీరు ఎందుకు అర్హులంటే:",
      viewDetails: "పథకం వివరాలు చూడండి",
      bookmark: "భద్రపరచండి",
      bookmarked: "భద్రపరచబడింది",
      noResults: "సరిపోలే పథకాలు కనుగొనబడలేదు."
    },
    detail: {
      overview: "అవలోకనం మరియు ప్రయోజనాలు",
      eligibility: "అర్హత నిబంధనలు",
      documents: "అవసరమైన పత్రాలు",
      howToApply: "దరఖాస్తు చేసుకునే విధానం",
      officialLink: "అధికారిక ప్రభుత్వ పోర్టల్‌ను సందర్శించండి",
      backToResults: "ఫలితాలకు తిరిగి వెళ్ళండి"
    },
    chat: {
      title: "సహాయక్ AI బహుభాషా సహాయకుడు",
      placeholder: "మీ ప్రాధాన్యత భాషలో ఏదైనా అడగండి...",
      send: "పంపండి",
      citations: "ప్రస్తావించిన పథకాలు:",
      disclaimer: "సమాధానాలు అధికారిక ప్రభుత్వ పథకం పత్రాలపై ఆధారపడి AI ద్వారా రూపొందించబడ్డాయి."
    }
  }),
  hi: createTranslation({
    brand: "सहायक एआई (SahayakAI)",
    nav: {
      home: "मुख्य पृष्ठ",
      eligibility: "पात्रता जांचें",
      schemes: "सभी योजनाएं",
      chat: "एआई सहायक",
      saved: "सहेजी गई योजनाएं",
      login: "लॉगिन",
      register: "पंजीकरण",
      logout: "लॉगआउट"
    },
    hero: {
      title: "अपने लिए योग्य भारतीय सरकारी योजनाएं खोजें",
      subtitle: "ग्रामीण और अर्ध-शहरी नागरिकों के लिए एक सरल, स्पष्ट और एआई-संचालित पोर्टल, त्वरित मार्गदर्शन।",
      checkBtn: "मेरी पात्रता जांचें",
      askAiBtn: "एआई सहायक से पूछें"
    },
    form: {
      title: "योजना पात्रता खोजक",
      subtitle: "कृपया सटीक सरकारी योजना परिणामों के लिए अपनी जानकारी भरें।",
      step1: "व्यक्तिगत विवरण",
      step2: "आय और सामाजिक वर्ग",
      step3: "व्यवसाय और स्थान",
      ageLabel: "आपकी आयु (वर्ष)",
      incomeLabel: "वार्षिक पारिवारिक आय (₹)",
      genderLabel: "लिंग",
      stateLabel: "राज्य / केंद्र शासित प्रदेश",
      occupationLabel: "मुख्य व्यवसाय",
      categoryLabel: "सामाजिक श्रेणी",
      areaLabel: "निवास क्षेत्र",
      rural: "ग्रामीण (गांव)",
      urban: "शहरी (शहर)",
      next: "अगला चरण",
      prev: "पीछे जाएं",
      submit: "पात्र योजनाएं खोजें",
      female: "महिला",
      male: "पुरुष",
      other: "अन्य",
      genderAll: "सभी / लिंग तटस्थ"
    },
    results: {
      title: "योजनाएं जिनके लिए आप पात्र हो सकते हैं",
      eligibleBadge: "100% पात्र",
      partialBadge: "आंशिक मिलान",
      reasonsTitle: "आप क्यों पात्र हैं:",
      viewDetails: "योजना विवरण देखें",
      bookmark: "सहेजें",
      bookmarked: "सहेजा गया",
      noResults: "कोई सटीक मिलान योजना नहीं मिली।"
    },
    detail: {
      overview: "अवलोकन और लाभ",
      eligibility: "पात्रता के नियम",
      documents: "आवश्यक दस्तावेज",
      howToApply: "आवेदन कैसे करें",
      officialLink: "आधिकारिक सरकारी पोर्टल पर जाएं",
      backToResults: "परिणामों पर वापस जाएं"
    },
    chat: {
      title: "सहायक एआई बहुभाषी सहायक",
      placeholder: "अपनी भाषा में कुछ भी पूछें...",
      send: "भेजें",
      citations: "संदर्भित योजनाएं:",
      disclaimer: "उत्तर सहायक एआई डेटाबेस में संग्रहीत आधिकारिक दस्तावेजों पर आधारित हैं।"
    }
  }),
  bn: createTranslation({
    brand: "সাহায়ক এআই (SahayakAI)",
    nav: {
      home: "হোম",
      eligibility: "যোগ্যতা যাঁচাই করুন",
      schemes: "সমস্ত প্রকল্প",
      chat: "এআই সহায়ক",
      saved: "সংরক্ষিত প্রকল্প",
      login: "লগইন",
      register: "নিবন্ধন",
      logout: "লগআউট"
    },
    form: {
      title: "প্রকল্পের যোগ্যতা সন্ধানকারী",
      subtitle: "সঠিক ফলাফলের জন্য আপনার বিবরণ প্রদান করুন।",
      step1: "ব্যক্তিগত বিবরণ",
      step2: "আয় এবং বিভাগ",
      step3: "পেশা এবং অবস্থান",
      female: "মহিলা",
      male: "পুরুষ",
      other: "অন্যান্য",
      genderAll: "সবাই / লিঙ্গ নিরপেক্ষ"
    },
    results: {
      title: "আপনার যোগ্য প্রকল্পগুলি",
      eligibleBadge: "১০০% যোগ্য",
      partialBadge: "আংশিক মিল",
      reasonsTitle: "কেন আপনি যোগ্য:",
      viewDetails: "বিস্তারিত দেখুন"
    }
  }),
  ta: createTranslation({
    brand: "சஹாயக் AI (SahayakAI)",
    nav: {
      home: "முகப்பு",
      eligibility: "தகுதியைச் சரிபார்க்கவும்",
      schemes: "அனைத்து திட்டங்களும்",
      chat: "AI உதவியாளர்",
      saved: "சேமிக்கப்பட்ட திட்டங்கள்",
      login: "உள்நுழை",
      register: "பதிவுசெய்",
      logout: "வெளியேறு"
    },
    form: {
      title: "திட்டத் தகுதி தேடல்",
      subtitle: "துல்லியமான முடிவுகளுக்கு உங்கள் விவரங்களை நிரப்பவும்.",
      female: "பெண்",
      male: "ஆண்",
      other: "மற்றவை",
      genderAll: "அனைத்தும்"
    },
    results: {
      title: "நீங்கள் தகுதியுள்ள திட்டங்கள்",
      eligibleBadge: "100% தகுதி",
      partialBadge: "பகுதி தகுதி",
      reasonsTitle: "நீங்கள் ஏன் தகுதியானவர்:",
      viewDetails: "விவரங்களைப் பார்க்கவும்"
    }
  }),
  mr: createTranslation({
    brand: "सहायक एआय (SahayakAI)",
    nav: {
      home: "मुख्य पृष्ठ",
      eligibility: "पात्रता तपासा",
      schemes: "सर्व योजना",
      chat: "एआय सहाय्यक",
      saved: "जतन केलेल्या योजना",
      login: "लॉगिन",
      register: "नोंदणी",
      logout: "लॉगआउट"
    },
    form: {
      title: "योजना पात्रता शोधक",
      female: "महिला",
      male: "पुरुष",
      other: "इतर",
      genderAll: "सर्व / लिंग तटस्थ"
    },
    results: {
      title: "तुमच्यासाठी पात्र योजना",
      eligibleBadge: "100% पात्र",
      partialBadge: "अंशतः पात्र",
      reasonsTitle: "तुम्ही का पात्र आहात:",
      viewDetails: "तपशील पहा"
    }
  }),
  gu: createTranslation({
    brand: "સહાયક AI (SahayakAI)",
    nav: {
      home: "હોમ",
      eligibility: "પાત્રતા ચકાસો",
      schemes: "તમામ યોજનાઓ",
      chat: "AI સહાયક",
      saved: "સેવ કરેલી યોજનાઓ",
      login: "લોગિન",
      register: "રજિસ્ટ્રેશન",
      logout: "લોગઆઉટ"
    },
    form: {
      title: "યોજના પાત્રતા શોધક",
      female: "મહિલા",
      male: "પુરુષ",
      other: "અન્ય",
      genderAll: "તમામ"
    },
    results: {
      title: "તમારા માટે પાત્ર યોજનાઓ",
      eligibleBadge: "100% પાત્ર",
      partialBadge: "આંશિક મેચ",
      reasonsTitle: "તમે શા માટે પાત્ર છો:",
      viewDetails: "વિગતો જુઓ"
    }
  }),
  kn: createTranslation({
    brand: "ಸಹಾಯಕ್ AI (SahayakAI)",
    nav: {
      home: "ಮುಖ್ಯ ಪುಟ",
      eligibility: "ಅರ್ಹತೆ ಪರೀಕ್ಷಿಸಿ",
      schemes: "ಎಲ್ಲಾ ಯೋಜನೆಗಳು",
      chat: "AI ಸಹಾಯಕ",
      saved: "ಉಳಿಸಿದ ಯೋಜನೆಗಳು",
      login: "ಲಾಗಿನ್",
      register: "ನೋಂದಣಿ",
      logout: "ಲಾಗ್‌ಔಟ್"
    },
    form: {
      title: "ಯೋಜನೆ ಅರ್ಹತಾ ಶೋಧಕ",
      female: "ಮಹಿಳೆ",
      male: "ಪುರುಷ",
      other: "ಇತರ",
      genderAll: "ಎಲ್ಲರೂ"
    },
    results: {
      title: "ನಿಮಗೆ ಅರ್ಹತೆಯಿರುವ ಯೋಜನೆಗಳು",
      eligibleBadge: "100% ಅರ್ಹರು",
      partialBadge: "ಭಾಗಶಃ ಅರ್ಹತೆ",
      reasonsTitle: "ನೀವು ಏಕೆ ಅರ್ಹರು:",
      viewDetails: "ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ"
    }
  })
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: ["hi", "en"],
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
