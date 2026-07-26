import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Bookmark, ArrowRight, Trash2 } from 'lucide-react';
import { API_BASE_URL } from '../config';

export const SavedSchemesPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { token } = useAuth();
  const [savedSchemes, setSavedSchemes] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchSavedSchemes = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE_URL}/schemes/saved`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSavedSchemes(res.data.savedSchemes || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchSavedSchemes();
  }, [token]);

  const handleRemove = async (schemeDbId: string) => {
    try {
      await axios.post(
        `${API_BASE_URL}/schemes/saved`,
        { schemeId: schemeDbId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSavedSchemes(prev => prev.filter(s => s._id !== schemeDbId));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <p className="text-emerald-300/70 text-sm">Loading saved eco schemes...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="bg-white p-6 rounded-3xl border border-[#EAE5DC] flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#FBE6DC] border border-[#F7CFBF] flex items-center justify-center text-[#C84B26]">
            <Bookmark className="w-5 h-5 text-[#C84B26]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-gray-900">{t('nav.saved')}</h1>
            </div>
            <p className="text-xs text-gray-600">Manage your bookmarked government welfare programs</p>
          </div>
        </div>
      </div>

      {savedSchemes.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-[#EAE5DC] text-center space-y-4 shadow-sm">
          <Bookmark className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-lg font-bold text-gray-900">No saved schemes yet</h3>
          <p className="text-sm text-gray-600 max-w-md mx-auto">
            You haven't bookmarked any schemes. Use the eligibility check or browse all schemes to save important options.
          </p>
          <Link to="/eligibility" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#C84B26] hover:bg-[#B33D1C] text-white font-bold text-sm shadow-md shadow-[#C84B26]/20">
            Check Eligibility
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedSchemes.map((scheme: any) => {
            const title = i18n.language === 'hi' && scheme.nameHindi ? scheme.nameHindi : scheme.name;
            const desc = i18n.language === 'hi' && scheme.shortDescriptionHindi ? scheme.shortDescriptionHindi : scheme.shortDescription;

            return (
              <div key={scheme._id} className="bg-white p-6 rounded-3xl border border-[#E5E0D8] shadow-sm hover:shadow-md hover:border-[#C84B26]/40 space-y-4 flex flex-col justify-between transition-all">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E6F4EA] text-[#166534]">
                      {scheme.category}
                    </span>
                    <button
                      onClick={() => handleRemove(scheme._id)}
                      className="text-gray-400 hover:text-red-500 p-1.5 rounded-xl hover:bg-red-50 transition-colors"
                      title="Remove Bookmark"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                  <p className="text-xs text-gray-600 line-clamp-3">{desc}</p>
                </div>

                <Link
                  to={`/schemes/${scheme._id || scheme.schemeId}`}
                  className="w-full py-2.5 rounded-2xl bg-[#FAF8F5] text-gray-800 text-xs font-semibold border border-[#E5E0D8] hover:border-[#C84B26]/40 hover:bg-[#FBE6DC]/30 hover:text-[#C84B26] flex items-center justify-center gap-1.5 transition-colors"
                >
                  View Scheme Details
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
