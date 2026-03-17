import mongoose, { Document, Schema } from 'mongoose';

export interface IAdminContactMessage extends Document {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  siteCode: string;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const adminContactMessageSchema = new Schema<IAdminContactMessage>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  siteCode: { type: String, required: true },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IAdminContactMessage>('AdminContactMessage', adminContactMessageSchema);
