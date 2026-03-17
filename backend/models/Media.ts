import mongoose, { Document, Schema } from 'mongoose';

export interface IMedia extends Document {
  type: string;
  title: string;
  description: string;
  file: string;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const mediaSchema = new Schema<IMedia>({
  type: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  file: { type: String, required: true },
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IMedia>('Media', mediaSchema);
