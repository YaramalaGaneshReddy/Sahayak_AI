import mongoose, { Schema, Document } from 'mongoose';

export interface IUserProfile {
  age?: number;
  annualIncome?: number;
  gender?: string;
  state?: string;
  occupation?: string;
  category?: string;
  isRural?: boolean;
}

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  profile?: IUserProfile;
  savedSchemes: mongoose.Types.ObjectId[];
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  profile: {
    age: Number,
    annualIncome: Number,
    gender: String,
    state: String,
    occupation: String,
    category: String,
    isRural: Boolean
  },
  savedSchemes: [{ type: Schema.Types.ObjectId, ref: 'Scheme' }]
}, { timestamps: true });

export default mongoose.model<IUser>('User', UserSchema);
