import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILessonItem {
  id: string;
  title: string;
  type: "video" | "article" | "problem";
  difficulty?: "Easy" | "Medium" | "Hard";
  duration?: string;
  videoUrl?: string;
  notes?: string;
  codeSnippet?: string;
}

export interface IModule {
  id: string;
  title: string;
  items: ILessonItem[];
}

export interface ICourse extends Document {
  slug: string;
  title: string;
  subtitle: string;
  kind: "core-subject" | "course" | "sheet";
  category: string;
  level: string;
  price: number;
  originalPrice?: number;
  isFree: boolean;
  badge?: string;
  instructor: string;
  modules: IModule[];
  order: number;
}

const LessonItemSchema = new Schema<ILessonItem>(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    type: { type: String, enum: ["video", "article", "problem"], default: "video" },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"] },
    duration: { type: String },
    videoUrl: { type: String },
    notes: { type: String },
    codeSnippet: { type: String },
  },
  { _id: false }
);

const ModuleSchema = new Schema<IModule>(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    items: { type: [LessonItemSchema], default: [] },
  },
  { _id: false }
);

const CourseSchema = new Schema<ICourse>(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    kind: {
      type: String,
      enum: ["core-subject", "course", "sheet"],
      default: "core-subject",
    },
    category: { type: String, required: true },
    level: { type: String, default: "Beginner to Advanced" },
    price: { type: Number, default: 0 },
    originalPrice: { type: Number },
    isFree: { type: Boolean, default: true },
    badge: { type: String },
    instructor: { type: String, default: "Rohit (rohittrv7)" },
    modules: { type: [ModuleSchema], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Course: Model<ICourse> =
  mongoose.models.Course || mongoose.model<ICourse>("Course", CourseSchema);
