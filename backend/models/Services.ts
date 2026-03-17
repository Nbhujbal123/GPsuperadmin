import mongoose, { Document, Schema } from 'mongoose';

export interface IServices extends Document {
  heroTitle: string;
  heroSubtitle: string;
  services: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const servicesSchema = new Schema<IServices>({
  heroTitle: { type: String, required: true },
  heroSubtitle: { type: String, required: true },
  services: [{ type: Object, required: true }],
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IServices>('Services', servicesSchema);
