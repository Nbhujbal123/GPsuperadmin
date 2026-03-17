import mongoose, { Document, Schema } from 'mongoose';

export interface IAdminGallery extends Document {
  image: string;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const adminGallerySchema = new Schema<IAdminGallery>({
  image: { type: String, required: true },
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IAdminGallery>('AdminGallery', adminGallerySchema);
