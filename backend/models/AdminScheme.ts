import mongoose, { Document, Schema } from 'mongoose';

export interface IAdminScheme extends Document {
  title: string;
  description: string;
  date: Date;
  status: string;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const adminSchemeSchema = new Schema<IAdminScheme>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  status: { type: String, required: true },
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IAdminScheme>('AdminScheme', adminSchemeSchema);
