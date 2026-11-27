import { Course } from "@/models/Course";
import { SEED_COURSES } from "@/lib/catalogData";

export * from "@/lib/catalogData";

/**
 * Server-only helper that ensures the MongoDB Course collection has the active GoForCode curriculum.
 */
export async function ensureCoursesSeeded(): Promise<boolean> {
  try {
    const activeSlugs = SEED_COURSES.map((c) => c.slug);
    const existing = await Course.find({ slug: { $in: activeSlugs } }).countDocuments();
    if (existing === 0) {
      await Course.deleteMany({});
      await Course.insertMany(SEED_COURSES);
    }
    return true;
  } catch (error) {
    console.warn("MongoDB seed check skipped (DB may be offline):", error);
    return false;
  }
}
