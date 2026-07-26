import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { Languages, Sparkles, UserCheck, Bookmark, LogOut, User, ChevronDown } from 'lucide-react';
import { INDIAN_LANGUAGES } from '../i18n';

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <nav className="sticky top-0 z-50 px-4 lg:px-8 py-3.5 flex items-center justify-between border-b border-[#EAE5DC] bg-[#FAF8F5]/95 backdrop-blur-md">
      {/* Brand Logo & Name */}
      <Link to="/" className="flex items-center gap-2.5 group">
        <div className="w-9 h-9 rounded-xl bg-[#FBE6DC] border border-[#F7CFBF] flex items-center justify-center text-[#C84B26] shadow-sm group-hover:scale-105 transition-transform">
          <Sparkles className="w-5 h-5 fill-[#C84B26]/20 text-[#C84B26]" />
        </div>
        <span className="text-xl font-extrabold text-[#1A1A1A] tracking-tight">
          Sahayak<span className="text-[#C84B26]">AI</span>
        </span>
      </Link>

      {/* Nav Actions - Center Navigation Links */}
      <div className="hidden md:flex items-center gap-7">
        <Link to="/" className="text-sm font-bold text-[#C84B26] hover:opacity-90 transition-opacity">
          {t('nav.home', 'Home')}
        </Link>
        <Link to="/eligibility" className="text-sm font-medium text-gray-700 hover:text-[#C84B26] transition-colors">
          {t('nav.eligibility', 'Check Eligibility')}
        </Link>
        <Link to="/schemes" className="text-sm font-medium text-gray-700 hover:text-[#C84B26] transition-colors">
          {t('nav.schemes', 'All Schemes')}
        </Link>
        <Link to="/chat" className="text-sm font-medium text-gray-700 hover:text-[#C84B26] transition-colors flex items-center gap-1">
          {t('nav.chat', 'Ask AI')}
        </Link>
      </div>

      {/* Right Side Buttons */}
      <div className="flex items-center gap-3">
        {/* Indian Languages Selector Dropdown */}
        <div className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl bg-white border border-[#E5E0D8] text-gray-800 shadow-sm hover:border-[#C84B26]/40 transition-all">
          <Languages className="w-4 h-4 text-[#C84B26] shrink-0" />
          <select
            value={i18n.language}
            onChange={handleLanguageChange}
            className="bg-transparent text-gray-800 font-semibold text-xs border-none outline-none cursor-pointer pr-1"
          >
            {INDIAN_LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code} className="bg-white text-gray-900">
                {lang.nativeName} ({lang.name})
              </option>
            ))}
          </select>
        </div>

        {/* Account Buttons */}
        {isAuthenticated ? (
          <div className="relative">
            <button
              onClick={() => setShowAccountMenu(!showAccountMenu)}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C84B26] text-white font-bold text-xs shadow-md shadow-[#C84B26]/20 hover:bg-[#B33D1C] transition-all cursor-pointer active:scale-95"
            >
              <div className="w-5 h-5 rounded-full bg-white text-[#C84B26] font-extrabold flex items-center justify-center text-[11px]">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
              </div>
              <span className="hidden sm:inline max-w-[110px] truncate">
                {user?.name || 'Account'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-white/80" />
            </button>

            {/* Dropdown Menu */}
            {showAccountMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-[#EAE5DC] rounded-2xl shadow-xl p-4 space-y-3 z-50 animate-fadeIn">
                <div className="border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[#C84B26]" />
                    <span className="text-xs font-bold text-[#C84B26] uppercase tracking-wider">Your Account</span>
                  </div>
                  <p className="text-sm font-bold text-gray-900 mt-1 truncate">{user?.name || 'User'}</p>
                  <p className="text-xs text-gray-500 truncate">{user?.email || 'user@sahayakai.gov.in'}</p>
                </div>

                <div className="space-y-1">
                  <Link
                    to="/saved"
                    onClick={() => setShowAccountMenu(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 hover:bg-[#FBE6DC]/40 hover:text-[#C84B26] transition-colors"
                  >
                    <Bookmark className="w-4 h-4 text-[#C84B26]" />
                    <span>Saved Schemes</span>
                  </Link>

                  <Link
                    to="/eligibility"
                    onClick={() => setShowAccountMenu(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 hover:bg-[#FBE6DC]/40 hover:text-[#C84B26] transition-colors"
                  >
                    <UserCheck className="w-4 h-4 text-[#C84B26]" />
                    <span>Check Eligibility</span>
                  </Link>
                </div>

                <div className="pt-2 border-t border-gray-100">
                  <button
                    onClick={() => {
                      setShowAccountMenu(false);
                      logout();
                      navigate('/');
                    }}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition-all cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="px-4 py-1.5 rounded-full bg-white hover:bg-gray-100 text-gray-800 font-semibold text-xs border border-[#E5E0D8] transition-all shadow-sm"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-5 py-1.5 rounded-full bg-[#C84B26] hover:bg-[#B33D1C] text-white font-bold text-xs shadow-md shadow-[#C84B26]/20 transition-all"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};
