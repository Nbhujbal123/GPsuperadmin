import mongoose, { Document, Schema } from 'mongoose';

export interface IAdminStructure extends Document {
  heroTitle: string;
  heroSubtitle: string;
  aboutTitle: string;
  aboutContent: string;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const adminStructureSchema = new Schema<IAdminStructure>({
  heroTitle: { type: String, required: true },
  heroSubtitle: { type: String, required: true },
  aboutTitle: { type: String, required: true },
  aboutContent: { type: String, required: true },
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IAdminStructure>('AdminStructure', adminStructureSchema);
