import mongoose, { Document, Schema } from 'mongoose';

export interface IOfficeBearers extends Document {
  bearers: Array<{
    name: string;
    position: string;
    photo: string;
  }>;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const officeBearersSchema = new Schema<IOfficeBearers>({
  bearers: [{ type: Object, required: true }],
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IOfficeBearers>('OfficeBearers', officeBearersSchema);
