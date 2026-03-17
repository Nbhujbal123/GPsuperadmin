import mongoose, { Document, Schema } from 'mongoose';

export interface IContact extends Document {
  heroTitle: string;
  heroSubtitle: string;
  formTitle: string;
  formDescription: string;
  contactInfoTitle: string;
  addressTitle: string;
  addressText: string;
  phoneTitle: string;
  phoneText: string;
  emailTitle: string;
  emailText: string;
  officeHoursTitle: string;
  officeHoursText: string;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const contactSchema = new Schema<IContact>({
  heroTitle: { type: String, required: true },
  heroSubtitle: { type: String, required: true },
  formTitle: { type: String, required: true },
  formDescription: { type: String, required: true },
  contactInfoTitle: { type: String, required: true },
  addressTitle: { type: String, required: true },
  addressText: { type: String, required: true },
  phoneTitle: { type: String, required: true },
  phoneText: { type: String, required: true },
  emailTitle: { type: String, required: true },
  emailText: { type: String, required: true },
  officeHoursTitle: { type: String, required: true },
  officeHoursText: { type: String, required: true },
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IContact>('Contact', contactSchema);
