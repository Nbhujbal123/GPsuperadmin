import mongoose, { Document, Schema } from 'mongoose';

export interface IAdminNotice extends Document {
  title: string;
  description: string;
  date: Date;
  pdf?: string;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const adminNoticeSchema = new Schema<IAdminNotice>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  pdf: { type: String, required: false },
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IAdminNotice>('AdminNotice', adminNoticeSchema);
