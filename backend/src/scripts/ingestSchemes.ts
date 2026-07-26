import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import Scheme from '../models/Scheme';
import SchemeChunk from '../models/SchemeChunk';
import { generateEmbedding } from '../services/ragService';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/schemesaathi';

async function ingestSchemes() {
  console.log('🚀 Connecting to MongoDB...');
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ MongoDB connected successfully.');

    const seedFilePath = path.join(__dirname, 'seedData.json');
    const rawData = fs.readFileSync(seedFilePath, 'utf-8');
    const schemesData = JSON.parse(rawData);

    console.log(`📋 Found ${schemesData.length} schemes to seed/ingest.`);

    // 1. Seed or Upsert Schemes in 'schemes' collection
    for (const schemeData of schemesData) {
      await Scheme.findOneAndUpdate(
        { schemeId: schemeData.schemeId },
        schemeData,
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }
    console.log('✅ All 15 schemes saved/updated in Database.');

    // 2. Clear old chunks to prevent duplication
    await SchemeChunk.deleteMany({});
    console.log('🧹 Existing vector scheme chunks cleared for re-ingestion.');

    // 3. Chunk and Embed schemes
    let totalChunks = 0;
    for (const scheme of schemesData) {
      console.log(`⏳ Embedding scheme: ${scheme.name} (${scheme.schemeId})...`);

      // Section 1: General Overview & Benefits
      const overviewChunk = `Scheme Name: ${scheme.name} (${scheme.nameHindi || ''})
Category: ${scheme.category}
Short Summary: ${scheme.shortDescription}
Detailed Benefits: ${scheme.benefitsDescription}
Official Portal Link: ${scheme.officialPortalLink}`;

      const overviewEmbedding = await generateEmbedding(overviewChunk);
      await SchemeChunk.create({
        schemeId: scheme.schemeId,
        schemeName: scheme.name,
        chunkContent: overviewChunk,
        embedding: overviewEmbedding,
        metadata: { category: scheme.category, section: 'Overview & Benefits' }
      });
      totalChunks++;

      // Section 2: Eligibility Rules & Targeted Audience
      const eligibilityChunk = `Scheme Name: ${scheme.name}
Eligibility Rules:
- Age Range: ${scheme.eligibilityRules.minAge} to ${scheme.eligibilityRules.maxAge} years
- Maximum Annual Income Ceiling: ₹${scheme.eligibilityRules.maxAnnualIncome}
- Target Gender: ${scheme.eligibilityRules.targetGender}
- Target Occupations: ${scheme.eligibilityRules.occupations.join(', ')}
- Target Categories: ${scheme.eligibilityRules.categories.join(', ')}
- States Applicable: ${scheme.eligibilityRules.states.join(', ')}
- Rural Only Requirement: ${scheme.eligibilityRules.isRuralOnly ? 'Yes' : 'No'}`;

      const eligibilityEmbedding = await generateEmbedding(eligibilityChunk);
      await SchemeChunk.create({
        schemeId: scheme.schemeId,
        schemeName: scheme.name,
        chunkContent: eligibilityChunk,
        embedding: eligibilityEmbedding,
        metadata: { category: scheme.category, section: 'Eligibility Criteria' }
      });
      totalChunks++;

      // Section 3: Required Documents & Application Steps
      const applicationChunk = `Scheme Name: ${scheme.name}
Required Documents:
${scheme.requiredDocuments.map((doc: string, idx: number) => `${idx + 1}. ${doc}`).join('\n')}

How to Apply Steps:
${scheme.applicationSteps.map((step: string, idx: number) => `Step ${idx + 1}: ${step}`).join('\n')}

Official Website Portal: ${scheme.officialPortalLink}`;

      const applicationEmbedding = await generateEmbedding(applicationChunk);
      await SchemeChunk.create({
        schemeId: scheme.schemeId,
        schemeName: scheme.name,
        chunkContent: applicationChunk,
        embedding: applicationEmbedding,
        metadata: { category: scheme.category, section: 'Documents & Application Steps' }
      });
      totalChunks++;
    }

    console.log(`🎉 Ingestion completed successfully! Created ${totalChunks} embedded chunks.`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Error during ingestion:', err);
    process.exit(1);
  }
}

ingestSchemes();
