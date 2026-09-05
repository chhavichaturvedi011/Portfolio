import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, index: true },
    phone: { type: String, required: true, trim: true, match: [/^\d{10}$/, "Phone number must be exactly 10 digits"] },
    projectType: { type: String, required: true, trim: true },
    timeline: { type: String, required: true, trim: true },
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
