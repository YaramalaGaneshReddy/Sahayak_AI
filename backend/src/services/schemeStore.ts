import fs from 'fs';
import path from 'path';
import Scheme, { IScheme } from '../models/Scheme';
import { filterEligibleSchemes, UserEligibilityQuery } from '../services/eligibilityEngine';

let localSchemesMemory: any[] = [];

function getLocalFallbackSchemes(): any[] {
  if (localSchemesMemory.length > 0) return localSchemesMemory;
  try {
    const candidatePaths = [
      path.join(__dirname, '..', 'scripts', 'seedData.json'),
      path.join(__dirname, '..', '..', 'src', 'scripts', 'seedData.json'),
      path.join(process.cwd(), 'src', 'scripts', 'seedData.json'),
      path.join(process.cwd(), 'dist', 'scripts', 'seedData.json')
    ];
    for (const p of candidatePaths) {
      if (fs.existsSync(p)) {
        const raw = fs.readFileSync(p, 'utf-8');
        localSchemesMemory = JSON.parse(raw);
        break;
      }
    }
  } catch (err) {
    console.error('Error loading local fallback schemes:', err);
  }
  return localSchemesMemory;
}

export async function getSchemesForEligibility(): Promise<any[]> {
  const fallback = getLocalFallbackSchemes();
  try {
    const dbSchemes = await Scheme.find({});
    if (dbSchemes && dbSchemes.length >= fallback.length) {
      return dbSchemes;
    }
    if (dbSchemes && dbSchemes.length > 0) {
      const dbSchemeIds = new Set(dbSchemes.map(s => s.schemeId));
      const missingFromFallback = fallback.filter(s => !dbSchemeIds.has(s.schemeId));
      return [...dbSchemes, ...missingFromFallback];
    }
  } catch (err) {
    // DB offline fallback
  }
  return fallback;
}
