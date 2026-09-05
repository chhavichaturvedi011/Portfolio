import mongoose from "mongoose";

const visitSchema = new mongoose.Schema(
  {
    visitorId: { type: String, required: true, index: true },
    sessionId: { type: String, required: true, unique: true, index: true },
    page: { type: String, default: "/" },
    referrer: { type: String, default: "direct" },
    userAgent: { type: String, default: "" },
    device: { type: String, enum: ["desktop", "tablet", "mobile"], default: "desktop" },
    ipHash: { type: String, default: "", index: true },
    hasEnquiry: { type: Boolean, default: false, index: true },
    enquiryId: { type: mongoose.Schema.Types.ObjectId, ref: "Enquiry", default: null },
  },
  { timestamps: true },
);

export default mongoose.model("Visit", visitSchema);
