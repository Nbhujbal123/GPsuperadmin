import mongoose, { Document, Schema } from 'mongoose';

export interface IGallery extends Document {
  image: string;
  title?: string;
  description?: string;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const gallerySchema = new Schema<IGallery>({
  image: { type: String, required: true },
  title: { type: String, required: false },
  description: { type: String, required: false },
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IGallery>('Gallery', gallerySchema);
