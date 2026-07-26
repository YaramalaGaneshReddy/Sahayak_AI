import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import authRoutes from './routes/auth';
import eligibilityRoutes from './routes/eligibility';
import schemeRoutes from './routes/schemes';
import chatRoutes from './routes/chat';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/schemesaathi';

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/eligibility', eligibilityRoutes);
app.use('/api/schemes', schemeRoutes);
app.use('/api/chat', chatRoutes);

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'SahayakAI Backend', 
    dbConnected: mongoose.connection.readyState === 1,
    timestamp: new Date() 
  });
});

async function checkAndAutoSeed() {
  try {
    const Scheme = (await import('./models/Scheme')).default;
    const count = await Scheme.countDocuments();
    if (count === 0) {
      console.log('🌱 Database is empty! Auto-seeding initial 15 Indian schemes...');
      const fs = await import('fs');
      const path = await import('path');
      const seedDataPath = path.join(__dirname, 'scripts', 'seedData.json');
      if (fs.existsSync(seedDataPath)) {
        const raw = fs.readFileSync(seedDataPath, 'utf-8');
        const data = JSON.parse(raw);
        for (const s of data) {
          await Scheme.findOneAndUpdate({ schemeId: s.schemeId }, s, { upsert: true });
        }
        console.log('✅ Auto-seeded 15 schemes into database.');
      }
    }
  } catch (err) {
    console.error('Error during auto-seed check:', err);
  }
}

// Start HTTP server locally if not on Vercel
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 SahayakAI Backend API running on http://localhost:${PORT}`);
  });
}

// Attempt MongoDB Connection asynchronously
mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 3000 })
  .then(async () => {
    console.log('✅ Connected to MongoDB database successfully.');
    await checkAndAutoSeed();
  })
  .catch((err) => {
    console.warn('⚠️ Could not connect to local MongoDB (127.0.0.1:27017). Running in standalone mode with memory seed fallback.');
  });

export default app;
