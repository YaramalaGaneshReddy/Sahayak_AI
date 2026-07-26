import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Send, Bot, User, BookOpen, RefreshCw, X, Sparkles } from 'lucide-react';
import { API_BASE_URL } from '../config';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  citedSchemes?: string[];
  timestamp: Date;
}

export const ChatPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: i18n.language !== 'en'
        ? 'नमस्ते! मैं सहायक एआई (SahayakAI) हूँ। आप मुझसे किसी भी भारतीय सरकारी योजना की पात्रता, आवश्यक दस्तावेज या आवेदन प्रक्रिया के बारे में अपनी भाषा में पूछ सकते हैं।'
        : 'Hello! I am SahayakAI. Ask me anything about Indian government schemes, eligibility, required documents, or application steps in your preferred language.',
      timestamp: new Date()
    }
  ]);

  useEffect(() => {
    if (location.state?.prefill) {
      setInput(location.state.prefill);
    }
  }, [location.state]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const lang = i18n.language;
      const response = await axios.post(`${API_BASE_URL}/chat`, {
        question: userText,
        language: lang
      });

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: response.data.answer,
        citedSchemes: response.data.citedSchemes,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: i18n.language !== 'en'
          ? 'क्षमा करें, आपके अनुरोध को संसाधित करते समय एक त्रुटि हुई। कृपया सुनिश्चित करें कि बैकएंड सर्वर चल रहा है।'
          : 'Sorry, an error occurred while processing your request. Please ensure the backend server is running.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const sampleQuestions = [
    { en: "What documents do I need for PM-KISAN?", hi: "पीएम किसान के लिए क्या दस्तावेज चाहिए?" },
    { en: "Who is eligible for Ayushman Bharat health card?", hi: "आयुष्मान भारत स्वास्थ्य कार्ड के लिए कौन पात्र है?" },
    { en: "What schemes are available for small business loans without collateral?", hi: "बिना गारंटी के छोटे व्यवसायों के लिए कौन सी ऋण योजनाएं हैं?" }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 flex flex-col h-[calc(100vh-6rem)]">
      {/* Header with Close Button */}
      <div className="bg-white p-4 rounded-t-3xl border border-[#EAE5DC] flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-[#FBE6DC] border border-[#F7CFBF] flex items-center justify-center text-[#C84B26]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900">{t('chat.title')}</h2>
            <p className="text-xs text-[#166534] font-semibold">● RAG Retrieval & Gemini AI Online</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMessages([messages[0]])}
            className="text-xs text-gray-600 hover:text-gray-900 flex items-center gap-1 bg-[#FAF8F5] px-3 py-1.5 rounded-full border border-[#E5E0D8]"
            title="Reset conversation"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            onClick={() => navigate(-1)}
            className="p-1.5 rounded-full bg-[#FAF8F5] text-gray-600 hover:text-gray-900 border border-[#E5E0D8] transition-colors"
            title="Close Assistant"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Window */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white border-x border-[#EAE5DC]">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-2xl flex items-center justify-center shrink-0 text-xs font-bold ${msg.sender === 'user' ? 'bg-[#C84B26] text-white shadow-md' : 'bg-[#FAF8F5] border border-[#E5E0D8] text-[#C84B26]'}`}>
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`max-w-[85%] sm:max-w-[75%] rounded-3xl p-4 space-y-2 border ${msg.sender === 'user' ? 'bg-[#FBE6DC] border-[#F7CFBF] text-gray-900 rounded-tr-none' : 'bg-[#FAF8F5] border-[#E5E0D8] text-gray-800 rounded-tl-none'}`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>

              {msg.citedSchemes && msg.citedSchemes.length > 0 && (
                <div className="pt-2 border-t border-gray-200 text-xs text-gray-500 flex flex-wrap items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#C84B26]" />
                  <span className="font-semibold text-gray-700">{t('chat.citations')}</span>
                  {msg.citedSchemes.map((s, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3 text-gray-500 text-xs py-2">
            <div className="w-8 h-8 rounded-2xl bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#C84B26]">
              <Bot className="w-4 h-4 animate-bounce" />
            </div>
            <span>Searching vector scheme database & generating response...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="px-4 py-2 bg-white border-x border-[#EAE5DC] flex gap-2 overflow-x-auto text-xs">
        {sampleQuestions.map((q, idx) => {
          const sampleText = i18n.language !== 'en' ? q.hi : q.en;
          return (
            <button
              key={idx}
              onClick={() => setInput(sampleText)}
              className="px-3.5 py-1.5 rounded-full bg-[#FAF8F5] text-gray-700 hover:text-gray-900 border border-[#E5E0D8] whitespace-nowrap shrink-0 transition-colors"
            >
              "{sampleText}"
            </button>
          );
        })}
      </div>

      {/* Input Box */}
      <form onSubmit={handleSend} className="bg-white p-3 rounded-b-3xl border border-[#EAE5DC] flex items-center gap-2 shadow-sm">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={t('chat.placeholder')}
          className="flex-1 px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E5E0D8] text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-[#C84B26]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-6 py-3 rounded-2xl bg-[#C84B26] hover:bg-[#B33D1C] text-white font-bold text-sm shadow-lg shadow-[#C84B26]/20 disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
        >
          <span>{t('chat.send')}</span>
          <Send className="w-4 h-4 text-white" />
        </button>
      </form>
    </div>
  );
};
