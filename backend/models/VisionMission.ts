import mongoose, { Document, Schema } from 'mongoose';

export interface IVisionMission extends Document {
  vision: {
    title: string;
    content: string;
  };
  mission: {
    title: string;
    content: string;
  };
  coreValues: {
    title: string;
    values: string[];
  };
  tagline: string;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const visionMissionSchema = new Schema<IVisionMission>({
  vision: {
    title: { type: String, required: true },
    content: { type: String, required: true },
  },
  mission: {
    title: { type: String, required: true },
    content: { type: String, required: true },
  },
  coreValues: {
    title: { type: String, required: true },
    values: { type: [String], required: true },
  },
  tagline: { type: String, required: true },
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IVisionMission>('VisionMission', visionMissionSchema);
