import mongoose, { Schema, Document } from 'mongoose';

export interface IEligibilityCriteria {
  minAge?: number;
  maxAge?: number;
  maxAnnualIncome?: number; // In INR
  targetGender?: 'All' | 'Female' | 'Male' | 'Other';
  occupations?: string[]; // e.g. ["Farmer", "Student", "Artisan", "Unemployed", "Self-Employed", "Worker", "Any"]
  categories?: string[]; // e.g. ["SC", "ST", "OBC", "General", "Any"]
  states?: string[]; // e.g. ["All", "Uttar Pradesh", "Bihar", "Madhya Pradesh", "Rajasthan", "Maharashtra"]
  isRuralOnly?: boolean;
}

export interface IScheme extends Document {
  schemeId: string;
  name: string;
  nameHindi?: string;
  category: 'Agriculture' | 'Education' | 'Health' | 'Women Empowerment' | 'Senior Citizen' | 'Employment & Business';
  shortDescription: string;
  shortDescriptionHindi?: string;
  benefitsDescription: string;
  benefitsDescriptionHindi?: string;
  eligibilityRules: IEligibilityCriteria;
  requiredDocuments: string[];
  requiredDocumentsHindi?: string[];
  applicationSteps: string[];
  applicationStepsHindi?: string[];
  officialPortalLink: string;
  createdAt: Date;
}

const SchemeSchema: Schema = new Schema({
  schemeId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  nameHindi: { type: String },
  category: { 
    type: String, 
    required: true,
    enum: ['Agriculture', 'Education', 'Health', 'Women Empowerment', 'Senior Citizen', 'Employment & Business']
  },
  shortDescription: { type: String, required: true },
  shortDescriptionHindi: { type: String },
  benefitsDescription: { type: String, required: true },
  benefitsDescriptionHindi: { type: String },
  eligibilityRules: {
    minAge: { type: Number, default: 0 },
    maxAge: { type: Number, default: 120 },
    maxAnnualIncome: { type: Number, default: Number.MAX_SAFE_INTEGER },
    targetGender: { type: String, default: 'All' },
    occupations: [{ type: String }],
    categories: [{ type: String }],
    states: [{ type: String }],
    isRuralOnly: { type: Boolean, default: false }
  },
  requiredDocuments: [{ type: String, required: true }],
  requiredDocumentsHindi: [{ type: String }],
  applicationSteps: [{ type: String, required: true }],
  applicationStepsHindi: [{ type: String }],
  officialPortalLink: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model<IScheme>('Scheme', SchemeSchema);
