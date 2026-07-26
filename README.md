# SchemeSaathi (स्कीमसाथी) - AI-Powered Government Scheme Discovery & Assistant Platform

SchemeSaathi is a full-stack MERN application with a RAG-based AI assistant designed to empower rural and semi-urban Indian citizens to discover government welfare schemes they are eligible for.

---

## 🌟 Key Features

1. **Deterministic Rule-Based Eligibility Engine**:
   - Evaluates user profile (Age, Annual Income ceiling, State, Gender, Category like SC/ST/OBC/General, and Occupation) against eligibility rules.
   - Computes match percentage scores and returns clear, understandable reasons why a user matches or fails criteria.

2. **Multilingual RAG AI Assistant (English & Hindi)**:
   - Uses MongoDB Vector Search and Google Gemini to answer questions grounded in 15 realistic Indian central & state welfare schemes.
   - Strictly references and cites source schemes in responses.
   - Instant language switching between English and Hindi for both UI strings and AI Chat output.

3. **Complete Scheme Directory & Details**:
   - 15 seeded government schemes across Agriculture, Education, Health, Women Empowerment, Senior Citizen, and Micro-business categories.
   - Details include clear benefits, eligibility breakdown, required documents checklist, step-by-step application instructions, and direct official portal links.

4. **User Auth & Bookmarks**:
   - Secure JWT-based registration and login.
   - Save/bookmark schemes to personal account.

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite) + TypeScript + TailwindCSS + react-router-dom + i18next (Multilingual EN/HI) + Lucide Icons.
- **Backend**: Node.js + Express + TypeScript + Mongoose + JWT + bcryptjs.
- **AI & RAG**: Google Gemini API (`@google/generative-ai`) + LangChain embeddings stored in MongoDB.
- **Database**: MongoDB (Local Mongoose or Atlas Vector Search).

---

## 🚀 Setup & Installation Instructions

### Prerequisites
- **Node.js**: v18+ installed
- **MongoDB**: Local MongoDB instance running on `mongodb://127.0.0.1:27017/schemesaathi` or a MongoDB Atlas Cluster URI.
- **Google Gemini API Key**: Get a free API key from [Google AI Studio](https://aistudio.google.com/).

---

### Step 1: Environment Configuration

1. Clone or navigate to the project directory:
   ```bash
   cd SahayakAI
   ```
2. Configure `.env` in `backend/.env` (or copy from `.env.example`):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/schemesaathi
   JWT_SECRET=schemesaathi_super_secret_jwt_key_2026
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```

---

### Step 2: Database Seeding & Ingestion Script

Run the seed & vector embedding ingestion script to populate MongoDB with the 15 realistic Indian government schemes and generate vector embeddings:

```bash
cd backend
npm run seed
```
*(Note: If no Gemini API key is provided, the ingestion script automatically generates deterministic fallback embeddings so local offline testing works seamlessly).*

---

### Step 3: Running the Application

#### Start Backend (Express API on Port 5000):
```bash
cd backend
npm run dev
```

#### Start Frontend (Vite App on Port 5173):
```bash
cd frontend
npm run dev
```

Open your browser and visit: `http://localhost:5173`

---

## 🧪 Sample Verification Questions for AI Chat

Once running, try these sample natural language queries in the **AI Saathi Assistant**:

1. **English**: *"What documents do I need to apply for PM-KISAN?"*
2. **Hindi**: *"पीएम किसान सम्मान निधि और उज्ज्वला योजना के लिए क्या पात्रता है?"*
3. **Business/Artisan**: *"What collateral-free loan schemes exist for small artisans or micro-enterprises?"*

---

## 📊 Build Scope Summary vs. Stretch Goals

| Built Feature | Status | Note |
|---|---|---|
| 15 Realistic Indian Schemes Seed Dataset | ✅ Built | Complete JSON data with rules, steps & docs |
| Deterministic Eligibility Rule Filter | ✅ Built | Fast, rule-based, non-hallucinating matching |
| Multilingual RAG Chat Engine (Gemini) | ✅ Built | Grounded answers + Scheme citations in EN & HI |
| i18n English/Hindi Language Switcher | ✅ Built | Instant UI & Chat translation |
| JWT Authentication & Saved Schemes | ✅ Built | Password hashing & bookmark management |
| Audio/Voice Input & Output | 💡 Stretch | Can be integrated via Web Speech API in v2 |
| WhatsApp Bot / SMS Integration | 💡 Stretch | Twilio API extension for feature phones |
