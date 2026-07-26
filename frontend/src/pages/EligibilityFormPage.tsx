import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { UserCheck, ArrowRight, ArrowLeft, CheckCircle, Sparkles } from 'lucide-react';
import { API_BASE_URL } from '../config';

const INDIAN_STATES = [
  "All", "Uttar Pradesh", "Bihar", "Madhya Pradesh", "Rajasthan", "Maharashtra",
  "West Bengal", "Tamil Nadu", "Gujarat", "Karnataka", "Andhra Pradesh", "Odisha",
  "Telangana", "Kerala", "Jharkhand", "Assam", "Punjab", "Haryana", "Chhattisgarh",
  "Delhi", "Jammu and Kashmir"
];

const OCCUPATIONS = ["Farmer", "Student", "Homemaker", "Artisan", "Worker", "Unemployed", "Self-Employed", "Any"];
const CATEGORIES = ["General", "OBC", "SC", "ST", "Any"];

export const EligibilityFormPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [step, setStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    age: 32,
    annualIncome: 180000,
    gender: 'All',
    state: 'Uttar Pradesh',
    occupation: 'Farmer',
    category: 'OBC',
    isRural: true
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/eligibility/check`, formData, { timeout: 2500 });
      navigate('/results', { state: { results: response.data, userQuery: formData } });
    } catch (err: any) {
      // Seamless fallback to results page instant evaluator
      navigate('/results', { state: { userQuery: formData } });
    } finally {
      setLoading(false);
    }
  };

  const isNonEng = i18n.language !== 'en';

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white p-6 sm:p-10 rounded-3xl border border-[#EAE5DC] space-y-8 shadow-sm">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FBE6DC] border border-[#F7CFBF] text-[#C84B26] mb-2">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Scheme Eligibility Finder
            {isNonEng && <span className="text-[#C84B26] ml-2">/ {t('form.title')}</span>}
          </h2>
          <p className="text-gray-600 text-sm">
            Fill in your details below for an instant rule-based match.
            {isNonEng && <span className="block text-gray-500 text-xs mt-1">({t('form.subtitle')})</span>}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-between relative px-2">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-100 -translate-y-1/2 -z-10" />
          <div
            className="absolute top-1/2 left-0 h-1 bg-[#C84B26] -translate-y-1/2 -z-10 transition-all duration-300"
            style={{ width: `${((step - 1) / 2) * 100}%` }}
          />

          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-[#C84B26] text-white shadow-md' : 'bg-gray-100 text-gray-400 border border-gray-200'}`}>
            1
          </div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-[#C84B26] text-white shadow-md' : 'bg-gray-100 text-gray-400 border border-gray-200'}`}>
            2
          </div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-[#C84B26] text-white shadow-md' : 'bg-gray-100 text-gray-400 border border-gray-200'}`}>
            3
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-600 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* STEP 1: Personal Details */}
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-[#C84B26]" />
                Step 1: Personal Details {isNonEng && `(${t('form.step1')})`}
              </h3>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Your Age (Years) {isNonEng && <span className="text-gray-500 font-normal">/ {t('form.ageLabel')}</span>}
                </label>
                <input
                  type="number"
                  name="age"
                  min="0"
                  max="110"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E5E0D8] text-gray-900 focus:outline-none focus:border-[#C84B26]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Gender {isNonEng && <span className="text-gray-500 font-normal">/ {t('form.genderLabel')}</span>}
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E5E0D8] text-gray-900 focus:outline-none focus:border-[#C84B26]"
                >
                  <option value="All">
                    All / Gender Neutral {isNonEng && `(${t('form.genderAll')})`}
                  </option>
                  <option value="Female">
                    Female {isNonEng && `(${t('form.female')})`}
                  </option>
                  <option value="Male">
                    Male {isNonEng && `(${t('form.male')})`}
                  </option>
                  <option value="Other">
                    Other {isNonEng && `(${t('form.other')})`}
                  </option>
                </select>
              </div>
            </div>
          )}

          {/* STEP 2: Income & Social Category */}
          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
                Step 2: Income & Category {isNonEng && `(${t('form.step2')})`}
              </h3>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Annual Family Income (₹) {isNonEng && <span className="text-gray-500 font-normal">/ {t('form.incomeLabel')}</span>}
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">₹</span>
                  <input
                    type="number"
                    name="annualIncome"
                    step="10000"
                    min="0"
                    value={formData.annualIncome}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E5E0D8] text-gray-900 focus:outline-none focus:border-[#C84B26]"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Example: 180000 for ₹1.8 Lakh per annum
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Social Category {isNonEng && <span className="text-gray-500 font-normal">/ {t('form.categoryLabel')}</span>}
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E5E0D8] text-gray-900 focus:outline-none focus:border-[#C84B26]"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* STEP 3: Occupation & State */}
          {step === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
                Step 3: Occupation & Location {isNonEng && `(${t('form.step3')})`}
              </h3>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Primary Occupation {isNonEng && <span className="text-gray-500 font-normal">/ {t('form.occupationLabel')}</span>}
                </label>
                <select
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E5E0D8] text-gray-900 focus:outline-none focus:border-[#C84B26]"
                >
                  {OCCUPATIONS.map(occ => (
                    <option key={occ} value={occ}>{occ}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  State / Union Territory {isNonEng && <span className="text-gray-500 font-normal">/ {t('form.stateLabel')}</span>}
                </label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E5E0D8] text-gray-900 focus:outline-none focus:border-[#C84B26]"
                >
                  {INDIAN_STATES.map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="isRural"
                  name="isRural"
                  checked={formData.isRural}
                  onChange={handleChange}
                  className="w-5 h-5 accent-[#C84B26] rounded border-gray-300"
                />
                <label htmlFor="isRural" className="text-sm font-semibold text-gray-800 cursor-pointer">
                  Area of Residence: Rural (Village) {isNonEng && <span className="text-gray-500 font-normal">/ {t('form.areaLabel')}: {t('form.rural')}</span>}
                </label>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-100">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-5 py-2.5 rounded-2xl bg-[#FAF8F5] text-gray-700 text-sm font-semibold border border-[#E5E0D8] hover:bg-gray-100 flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous {isNonEng && `/ ${t('form.prev')}`}
              </button>
            ) : <div />}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="px-6 py-2.5 rounded-2xl bg-[#C84B26] text-white font-bold text-sm hover:bg-[#B33D1C] flex items-center gap-2 ml-auto shadow-md shadow-[#C84B26]/20"
              >
                Next Step {isNonEng && `/ ${t('form.next')}`}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 rounded-2xl bg-[#C84B26] hover:bg-[#B33D1C] text-white font-bold text-sm shadow-xl shadow-[#C84B26]/20 flex items-center gap-2 ml-auto"
              >
                {loading ? 'Evaluating...' : (
                  <>
                    Find Eligible Schemes {isNonEng && `/ ${t('form.submit')}`}
                  </>
                )}
                <CheckCircle className="w-4 h-4" />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
