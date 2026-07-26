import mongoose, { Schema, Document } from 'mongoose';

export interface ISchemeChunk extends Document {
  schemeId: string;
  schemeName: string;
  chunkContent: string;
  embedding: number[];
  metadata: {
    category: string;
    section: string;
  };
}

const SchemeChunkSchema: Schema = new Schema({
  schemeId: { type: String, required: true },
  schemeName: { type: String, required: true },
  chunkContent: { type: String, required: true },
  embedding: { type: [Number], required: true },
  metadata: {
    category: { type: String },
    section: { type: String }
  }
}, { timestamps: true });

export default mongoose.model<ISchemeChunk>('SchemeChunk', SchemeChunkSchema);
