import Enquiry from "../models/Enquiry.js";
import QuickLead from "../models/QuickLead.js";
import Visit from "../models/Visit.js";
import { sendEnquiryMail, sendQuickLeadMail } from "../services/mailer.js";
import { cleanText, normalizeEmail, isEmail } from "../utils/sanitize.js";

export async function createEnquiry(req, res, next) {
  try {
    const name = cleanText(req.body.name, 120);
    const email = normalizeEmail(req.body.email);
    const phone = cleanText(req.body.phone, 40);
    const projectType = cleanText(req.body.projectType, 100);
    const timeline = cleanText(req.body.timeline, 100);
    const message = cleanText(req.body.message, 5000);
    const visitorId = cleanText(req.body.visitorId, 120);

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "Name, email and project details are required." });
    }
    if (!isEmail(email)) {
      return res.status(400).json({ success: false, message: "Please enter a valid email address." });
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      projectType,
      timeline,
      message,
      visitorId,
    });

    if (visitorId) {
      await Visit.findOneAndUpdate(
        { visitorId },
        { $set: { hasEnquiry: true, enquiryId: enquiry._id } },
        { sort: { createdAt: -1 } },
      );
    }

    try {
      await sendEnquiryMail(enquiry);
    } catch (mailError) {
      console.error("Owner enquiry email failed:", mailError);
      // Keep saved enquiry in DB, but tell frontend that delivery failed.
      return res.status(502).json({
        success: false,
        message: "Your enquiry was saved, but email delivery failed. Please email me directly at chhavichaturvedi011@gmail.com.",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Your project enquiry has been sent successfully.",
      enquiryId: enquiry._id,
    });
  } catch (error) {
    next(error);
  }
}

export async function createQuickLead(req, res, next) {
  try {
    const email = normalizeEmail(req.body.email);
    const visitorId = cleanText(req.body.visitorId, 120);
    const source = cleanText(req.body.source, 40) || "portfolio";
    const page = cleanText(req.body.page, 500) || "/";
    const referrer = cleanText(req.body.referrer, 500) || "direct";

    if (!email || !isEmail(email)) {
      return res.status(400).json({ success: false, message: "Please enter a valid email address." });
    }

    const safeSource = ["popup", "project-cta", "portfolio"].includes(source) ? source : "portfolio";

    const recent = await QuickLead.findOne({
      email,
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    }).sort({ createdAt: -1 });

    if (recent) {
      return res.status(200).json({
        success: true,
        duplicate: true,
        message: "Thanks! I already have your email and will get back to you soon.",
      });
    }

    const lead = await QuickLead.create({
      email,
      visitorId,
      source: safeSource,
      page,
      referrer,
    });

    if (visitorId) {
      await Visit.findOneAndUpdate(
        { visitorId },
        { $set: { hasEnquiry: true } },
        { sort: { createdAt: -1 } },
      );
    }

    try {
      await sendQuickLeadMail(lead);
    } catch (mailError) {
      console.error("Quick lead email failed:", mailError);
      return res.status(502).json({
        success: false,
        message: "Your email was saved, but notification delivery failed. Please email me directly at chhavichaturvedi011@gmail.com.",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Thanks! I’ll get back to you soon.",
    });
  } catch (error) {
    next(error);
  }
}

