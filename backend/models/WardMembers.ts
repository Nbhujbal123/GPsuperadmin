import mongoose, { Document, Schema } from 'mongoose';

export interface IWardMembers extends Document {
  members: Array<{
    name: string;
    position: string;
    photo: string;
  }>;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const wardMembersSchema = new Schema<IWardMembers>({
  members: [{ type: Object, required: true }],
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IWardMembers>('WardMembers', wardMembersSchema);
