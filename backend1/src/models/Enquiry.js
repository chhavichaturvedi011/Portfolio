import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, index: true },
    phone: { type: String, default: "", trim: true },
    projectType: { type: String, default: "", trim: true },
    timeline: { type: String, default: "", trim: true },
    message: { type: String, required: true, trim: true },
    visitorId: { type: String, default: "", index: true },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "closed"],
      default: "new",
      index: true,
    },
    source: { type: String, default: "portfolio-contact-form" },
  },
  { timestamps: true },
);

export default mongoose.model("Enquiry", enquirySchema);
