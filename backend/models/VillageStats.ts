import mongoose, { Document, Schema } from 'mongoose';

export interface IVillageStats extends Document {
  population: number;
  households: number;
  area: string;
  literacyRate: number;
  employmentRate: number;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const villageStatsSchema = new Schema<IVillageStats>({
  population: { type: Number, required: true },
  households: { type: Number, required: true },
  area: { type: String, required: true },
  literacyRate: { type: Number, required: true },
  employmentRate: { type: Number, required: true },
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IVillageStats>('VillageStats', villageStatsSchema);
