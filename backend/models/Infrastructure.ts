import mongoose, { Document, Schema } from 'mongoose';

export interface IInfrastructure extends Document {
  facilities: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const infrastructureSchema = new Schema<IInfrastructure>({
  facilities: [{ type: Object, required: true }],
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IInfrastructure>('Infrastructure', infrastructureSchema);
