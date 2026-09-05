import mongoose from "mongoose";

const quickLeadSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, trim: true, lowercase: true, index: true },
    visitorId: { type: String, default: "", trim: true, index: true },
    source: {
      type: String,
      enum: ["popup", "project-cta", "portfolio"],
      default: "portfolio",
      index: true,
    },
    page: { type: String, default: "/", trim: true },
    referrer: { type: String, default: "direct", trim: true },
    status: {
      type: String,
      enum: ["new", "contacted", "closed"],
      default: "new",
      index: true,
    },
  },
  { timestamps: true },
);

quickLeadSchema.index({ email: 1, source: 1, createdAt: -1 });

export default mongoose.model("QuickLead", quickLeadSchema);
