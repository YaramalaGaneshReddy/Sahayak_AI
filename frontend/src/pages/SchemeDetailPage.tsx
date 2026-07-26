import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { ArrowLeft, CheckCircle2, FileText, ExternalLink, Sparkles, ShieldCheck, UserCheck } from 'lucide-react';
import { API_BASE_URL } from '../config';

export const SchemeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();

  const [scheme, setScheme] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchScheme = async () => {
      if (!id || id === 'undefined') {
        setError('Invalid scheme ID selected.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`${API_BASE_URL}/schemes/${id}`);
        if (response.data && response.data.scheme) {
          setScheme(response.data.scheme);
        } else {
          throw new Error('Scheme data empty');
        }
      } catch (err: any) {
        try {
          // Fallback lookup from full schemes list
          const allRes = await axios.get('http://localhost:5000/api/schemes');
          const schemesList = allRes.data?.schemes || [];
          const found = schemesList.find((s: any) => 
            (s._id && s._id.toString() === id) || 
            (s.schemeId && s.schemeId === id) ||
            (s.name && s.name.toLowerCase().includes(id.toLowerCase()))
          );
          if (found) {
            setScheme(found);
            setError(null);
          } else {
            setError('Scheme details not found.');
          }
        } catch (fallbackErr) {
          setError('Failed to load scheme details. Please ensure the backend API server is running.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchScheme();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-emerald-300/70 text-sm">Loading eco scheme details...</p>
      </div>
    );
  }

  if (error || !scheme) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-red-400">{error || 'Scheme not found.'}</p>
        <Link to="/schemes" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-950 text-emerald-200 border border-emerald-800">
          <ArrowLeft className="w-4 h-4" />
          Back to Schemes
        </Link>
      </div>
    );
  }

  const name = i18n.language === 'hi' && scheme.nameHindi ? scheme.nameHindi : scheme.name;
  const desc = i18n.language === 'hi' && scheme.shortDescriptionHindi ? scheme.shortDescriptionHindi : scheme.shortDescription;
  const benefits = i18n.language === 'hi' && scheme.benefitsDescriptionHindi ? scheme.benefitsDescriptionHindi : scheme.benefitsDescription;
  const documents = i18n.language === 'hi' && scheme.requiredDocumentsHindi ? scheme.requiredDocumentsHindi : scheme.requiredDocuments;
  const steps = i18n.language === 'hi' && scheme.applicationStepsHindi ? scheme.applicationStepsHindi : scheme.applicationSteps;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Back Button */}
      <Link
        to={-1 as any}
        className="inline-flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-[#C84B26] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('detail.backToResults')}
      </Link>

      {/* Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#EAE5DC] space-y-4 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E6F4EA] text-[#166534]">
            {scheme.category}
          </span>
          <span className="text-xs font-mono text-gray-400">{scheme.schemeId}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 flex items-center gap-3">
          <Sparkles className="w-7 h-7 text-[#C84B26] shrink-0" />
          {name}
        </h1>
        <p className="text-base text-gray-600 leading-relaxed">{desc}</p>

        {(() => {
          const schemeSlugMap: Record<string, string> = {
            'PM-KISAN': 'pmkisan',
            'PM-UJJWALA': 'pmuy',
            'AYUSHMAN-BHARAT': 'ab-pmjay',
            'PM-AWAS-RURAL': 'pmay-g',
            'SUKANYA-SAMRIDDHI': 'ssy',
            'MGNREGA': 'mgnrega',
            'ATAL-PENSION': 'apy',
            'PM-MUDRA': 'pmmy',
            'PM-MATRU-VANDANA': 'pmmvy',
            'POST-MATRIC-SCHOLARSHIP': 'pms-sc',
            'IGNOAPS': 'ignoaps',
            'PM-VISHWAKARMA': 'pm-vishwakarma',
            'STAND-UP-INDIA': 'sui',
            'PM-FASAL-BIMA': 'pmfby',
            'PM-POSHAN': 'pm-poshan'
          };

          const slug = schemeSlugMap[scheme.schemeId] || scheme.schemeId?.toLowerCase();
          const primaryGovtUrl = `https://www.myscheme.gov.in/schemes/${slug}`;

          const rawDirect = scheme.officialPortalLink;
          let directMinistryUrl = rawDirect && !rawDirect.includes('myscheme.gov.in') 
            ? (rawDirect.startsWith('http') ? rawDirect : `https://${rawDirect}`)
            : null;

          if (scheme.schemeId === 'PM-AWAS-RURAL') {
            directMinistryUrl = 'https://pmaymis.gov.in';
          }

          return (
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href={primaryGovtUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#C84B26] hover:bg-[#B33D1C] text-white font-bold text-sm shadow-lg shadow-[#C84B26]/20 transition-all cursor-pointer"
              >
                <span>{t('detail.officialLink')} (myScheme.gov.in)</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              {directMinistryUrl && (
                <a
                  href={directMinistryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FAF8F5] hover:bg-gray-100 text-gray-800 font-semibold text-sm border border-[#E5E0D8] transition-all cursor-pointer"
                >
                  <span>Direct Ministry Portal</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#C84B26]" />
                </a>
              )}
            </div>
          );
        })()}
      </div>

      {/* Grid details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Benefits Card */}
        <div className="bg-white p-6 rounded-3xl space-y-3 border border-[#EAE5DC] shadow-sm">
          <div className="flex items-center gap-2 text-gray-900 font-bold text-lg border-b border-gray-100 pb-2">
            <ShieldCheck className="w-5 h-5 text-[#C84B26]" />
            <h3>{t('detail.overview')}</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">{benefits}</p>
        </div>

        {/* Eligibility Rules Summary */}
        <div className="bg-white p-6 rounded-3xl space-y-3 border border-[#EAE5DC] shadow-sm">
          <div className="flex items-center gap-2 text-gray-900 font-bold text-lg border-b border-gray-100 pb-2">
            <UserCheck className="w-5 h-5 text-[#C84B26]" />
            <h3>{t('detail.eligibility')}</h3>
          </div>
          <ul className="text-xs text-gray-600 space-y-2">
            <li className="flex justify-between border-b border-gray-100 pb-1">
              <span className="text-gray-500">Age Limit:</span>
              <span className="font-semibold text-gray-900">{scheme.eligibilityRules?.minAge || 0} - {scheme.eligibilityRules?.maxAge || 100} Years</span>
            </li>
            <li className="flex justify-between border-b border-gray-100 pb-1">
              <span className="text-gray-500">Income Ceiling:</span>
              <span className="font-semibold text-gray-900">
                {scheme.eligibilityRules?.maxAnnualIncome < 10000000 
                  ? `₹${scheme.eligibilityRules.maxAnnualIncome.toLocaleString('en-IN')}`
                  : 'No strict ceiling'}
              </span>
            </li>
            <li className="flex justify-between border-b border-gray-100 pb-1">
              <span className="text-gray-500">Target Gender:</span>
              <span className="font-semibold text-gray-900">{scheme.eligibilityRules?.targetGender || 'All'}</span>
            </li>
            <li className="flex justify-between border-b border-gray-100 pb-1">
              <span className="text-gray-500">Target Occupations:</span>
              <span className="font-semibold text-gray-900">{scheme.eligibilityRules?.occupations?.join(', ')}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Documents Needed Section */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#EAE5DC] space-y-4 shadow-sm">
        <div className="flex items-center gap-2 text-gray-900 font-bold text-lg border-b border-gray-100 pb-2">
          <FileText className="w-5 h-5 text-[#C84B26]" />
          <h3>{t('detail.documents')}</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {documents.map((doc: string, idx: number) => (
            <div key={idx} className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF8F5] border border-[#E5E0D8] text-sm text-gray-800">
              <CheckCircle2 className="w-4 h-4 text-[#166534] shrink-0" />
              <span>{doc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Application Steps */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#EAE5DC] space-y-4 shadow-sm">
        <div className="flex items-center gap-2 text-gray-900 font-bold text-lg border-b border-gray-100 pb-2">
          <Sparkles className="w-5 h-5 text-[#C84B26]" />
          <h3>{t('detail.howToApply')}</h3>
        </div>
        <div className="space-y-4">
          {steps.map((stepStr: string, idx: number) => (
            <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF8F5] border border-[#E5E0D8]">
              <div className="w-7 h-7 rounded-xl bg-[#FBE6DC] text-[#C84B26] font-bold text-xs flex items-center justify-center shrink-0 border border-[#F7CFBF]">
                {idx + 1}
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mt-0.5">{stepStr}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
