import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPurchase extends Document {
  userId: string;
  courseSlug: string;
  itemTitle: string;
  amount: number;
  paymentMethod: string;
  transactionId: string;
  status: "paid" | "pending";
  createdAt: Date;
}

const PurchaseSchema = new Schema<IPurchase>(
  {
    userId: { type: String, required: true, index: true },
    courseSlug: { type: String, required: true, index: true },
    itemTitle: { type: String, required: true },
    amount: { type: Number, required: true },
    paymentMethod: { type: String, default: "UPI / Card" },
    transactionId: { type: String, required: true },
    status: { type: String, enum: ["paid", "pending"], default: "paid" },
  },
  { timestamps: true }
);

PurchaseSchema.index({ userId: 1, courseSlug: 1 }, { unique: true });

export const Purchase: Model<IPurchase> =
  mongoose.models.Purchase ||
  mongoose.model<IPurchase>("Purchase", PurchaseSchema);
