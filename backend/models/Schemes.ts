import mongoose, { Document, Schema } from 'mongoose';

export interface ISchemes extends Document {
  heroTitle: string;
  heroSubtitle: string;
  projectsTitle: string;
  ongoingTab: string;
  completedTab: string;
  plannedTab: string;
  ongoingProjects: Array<{
    title: string;
    description: string;
    status: string;
  }>;
  completedProjects: Array<{
    title: string;
    description: string;
    status: string;
  }>;
  plannedProjects: Array<{
    title: string;
    description: string;
    status: string;
  }>;
  availableSchemesTitle: string;
  schemes: Array<{
    title: string;
    description: string;
    eligibility: string;
    eligibilityValue: string;
    benefits: string;
    benefitsValue: string;
    application: string;
    applicationValue: string;
    moreInfo: string;
    moreInfoLink: string;
  }>;
  progressPhotosTitle: string;
  progressPhotos: Array<{
    image: string;
    title: string;
    description: string;
  }>;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const schemesSchema = new Schema<ISchemes>({
  heroTitle: { type: String, required: true },
  heroSubtitle: { type: String, required: true },
  projectsTitle: { type: String, required: true },
  ongoingTab: { type: String, required: true },
  completedTab: { type: String, required: true },
  plannedTab: { type: String, required: true },
  ongoingProjects: [{ type: Object, required: true }],
  completedProjects: [{ type: Object, required: true }],
  plannedProjects: [{ type: Object, required: true }],
  availableSchemesTitle: { type: String, required: true },
  schemes: [{ type: Object, required: true }],
  progressPhotosTitle: { type: String, required: true },
  progressPhotos: [{ type: Object, required: true }],
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<ISchemes>('Schemes', schemesSchema);
