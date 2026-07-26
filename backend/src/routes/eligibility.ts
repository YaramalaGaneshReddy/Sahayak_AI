import { Router, Request, Response } from 'express';
import Scheme from '../models/Scheme';
import { filterEligibleSchemes, UserEligibilityQuery } from '../services/eligibilityEngine';
import { getSchemesForEligibility } from '../services/schemeStore';

const router = Router();

// POST /api/eligibility/check
router.post('/check', async (req: Request, res: Response) => {
  try {
    const { age, annualIncome, gender, state, occupation, category, isRural } = req.body;

    if (age === undefined || annualIncome === undefined || !gender || !state || !occupation || !category) {
      return res.status(400).json({
        error: 'Missing required profile fields: age, annualIncome, gender, state, occupation, and category are required.'
      });
    }

    const query: UserEligibilityQuery = {
      age: Number(age),
      annualIncome: Number(annualIncome),
      gender,
      state,
      occupation,
      category,
      isRural: Boolean(isRural)
    };

    const allSchemes = await getSchemesForEligibility();

    const results = filterEligibleSchemes(allSchemes, query);

    const eligibleSchemes = results.filter(r => r.isEligible);
    const partiallyMatchedSchemes = results.filter(r => !r.isEligible && r.matchScore >= 50);

    res.json({
      totalSchemesEvaluated: allSchemes.length,
      eligibleCount: eligibleSchemes.length,
      partiallyMatchedCount: partiallyMatchedSchemes.length,
      results
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Error processing eligibility check.' });
  }
});

export default router;
