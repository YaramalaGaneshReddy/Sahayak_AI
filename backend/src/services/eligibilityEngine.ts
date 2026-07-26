import { IScheme } from '../models/Scheme';

export interface UserEligibilityQuery {
  age: number;
  annualIncome: number;
  gender: 'Female' | 'Male' | 'Other' | 'All';
  state: string;
  occupation: string;
  category: string; // SC, ST, OBC, General
  isRural?: boolean;
}

export interface EligibilityResult {
  scheme: IScheme;
  isEligible: boolean;
  matchScore: number; // 0 - 100%
  eligibleReasons: string[];
  ineligibleReasons: string[];
}

export function filterEligibleSchemes(schemes: IScheme[], query: UserEligibilityQuery): EligibilityResult[] {
  const results: EligibilityResult[] = [];

  for (const scheme of schemes) {
    const rules = scheme.eligibilityRules;
    const eligibleReasons: string[] = [];
    const ineligibleReasons: string[] = [];
    let passedCriteriaCount = 0;
    let totalCriteriaCount = 0;

    // 1. Age Check
    totalCriteriaCount++;
    if (rules.minAge !== undefined && query.age < rules.minAge) {
      ineligibleReasons.push(`Age (${query.age}) is below minimum required age (${rules.minAge})`);
    } else if (rules.maxAge !== undefined && query.age > rules.maxAge) {
      ineligibleReasons.push(`Age (${query.age}) exceeds maximum limit (${rules.maxAge})`);
    } else {
      passedCriteriaCount++;
      eligibleReasons.push(`Age meets criteria (${rules.minAge || 0}-${rules.maxAge || 100} yrs)`);
    }

    // 2. Income Check
    totalCriteriaCount++;
    if (rules.maxAnnualIncome !== undefined && query.annualIncome > rules.maxAnnualIncome) {
      ineligibleReasons.push(`Annual income (₹${query.annualIncome.toLocaleString('en-IN')}) exceeds ceiling limit of ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}`);
    } else {
      passedCriteriaCount++;
      if (rules.maxAnnualIncome && rules.maxAnnualIncome < Number.MAX_SAFE_INTEGER) {
        eligibleReasons.push(`Annual income is within eligibility limit of ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}`);
      } else {
        eligibleReasons.push(`Income criteria satisfied`);
      }
    }

    // 3. Gender Check
    if (rules.targetGender && rules.targetGender !== 'All') {
      totalCriteriaCount++;
      if (query.gender.toLowerCase() !== rules.targetGender.toLowerCase()) {
        ineligibleReasons.push(`Scheme is targeted for ${rules.targetGender} candidates`);
      } else {
        passedCriteriaCount++;
        eligibleReasons.push(`Gender requirement matched (${rules.targetGender})`);
      }
    }

    // 4. Occupation Check
    if (rules.occupations && rules.occupations.length > 0 && !rules.occupations.includes('Any')) {
      totalCriteriaCount++;
      const normOccupation = query.occupation.trim().toLowerCase();
      const matchesOccupation = rules.occupations.some(o => 
        o.toLowerCase() === normOccupation || o.toLowerCase() === 'any'
      );
      if (!matchesOccupation) {
        ineligibleReasons.push(`Required occupation: ${rules.occupations.join(', ')}`);
      } else {
        passedCriteriaCount++;
        eligibleReasons.push(`Occupation matches scheme focus (${query.occupation})`);
      }
    }

    // 5. Category Check (SC/ST/OBC/General)
    if (rules.categories && rules.categories.length > 0 && !rules.categories.includes('Any')) {
      totalCriteriaCount++;
      const normCategory = query.category.trim().toLowerCase();
      const matchesCategory = rules.categories.some(c => 
        c.toLowerCase() === normCategory || c.toLowerCase() === 'any'
      );
      if (!matchesCategory) {
        ineligibleReasons.push(`Targeted category: ${rules.categories.join(', ')}`);
      } else {
        passedCriteriaCount++;
        eligibleReasons.push(`Category criteria matched (${query.category})`);
      }
    }

    // 6. State Check
    if (rules.states && rules.states.length > 0 && !rules.states.includes('All')) {
      totalCriteriaCount++;
      const normState = query.state.trim().toLowerCase();
      const matchesState = rules.states.some(s => 
        s.toLowerCase() === normState || s.toLowerCase() === 'all'
      );
      if (!matchesState) {
        ineligibleReasons.push(`State specific scheme for: ${rules.states.join(', ')}`);
      } else {
        passedCriteriaCount++;
        eligibleReasons.push(`State matches target area (${query.state})`);
      }
    }

    const matchScore = Math.round((passedCriteriaCount / totalCriteriaCount) * 100);
    const isEligible = ineligibleReasons.length === 0;

    results.push({
      scheme,
      isEligible,
      matchScore,
      eligibleReasons,
      ineligibleReasons
    });
  }

  // Sort: Eligible first, then highest score
  return results.sort((a, b) => {
    if (a.isEligible && !b.isEligible) return -1;
    if (!a.isEligible && b.isEligible) return 1;
    return b.matchScore - a.matchScore;
  });
}
