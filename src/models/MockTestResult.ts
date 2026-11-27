import mongoose, { Schema, Document, Model } from "mongoose";

export interface IMockTestResult extends Document {
  userId: string;
  testId: string;
  testTitle: string;
  score: number;
  total: number;
  percentage: number;
  createdAt: Date;
}

const MockTestResultSchema = new Schema<IMockTestResult>(
  {
    userId: { type: String, required: true, index: true },
    testId: { type: String, required: true },
    testTitle: { type: String, required: true },
    score: { type: Number, required: true },
    total: { type: Number, required: true },
    percentage: { type: Number, required: true },
  },
  { timestamps: true }
);

export const MockTestResult: Model<IMockTestResult> =
  mongoose.models.MockTestResult ||
  mongoose.model<IMockTestResult>("MockTestResult", MockTestResultSchema);
