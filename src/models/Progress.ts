import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProgress extends Document {
  userId: string;
  courseSlug: string;
  completedItemIds: string[];
  updatedAt: Date;
}

const ProgressSchema = new Schema<IProgress>(
  {
    userId: { type: String, required: true, index: true },
    courseSlug: { type: String, required: true, index: true },
    completedItemIds: { type: [String], default: [] },
  },
  { timestamps: true }
);

ProgressSchema.index({ userId: 1, courseSlug: 1 }, { unique: true });

export const Progress: Model<IProgress> =
  mongoose.models.Progress || mongoose.model<IProgress>("Progress", ProgressSchema);
