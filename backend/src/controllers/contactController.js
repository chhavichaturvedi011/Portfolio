import Enquiry from "../models/Enquiry.js";
import QuickLead from "../models/QuickLead.js";
import Visit from "../models/Visit.js";
import { sendEnquiryMail, sendQuickLeadMail } from "../services/mailer.js";
import { cleanText, normalizeEmail, isEmail } from "../utils/sanitize.js";

function normalizePhone(value) {
  let digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

export async function createEnquiry(req, res, next) {
  try {
    const name = cleanText(req.body.name, 120);
    const email = normalizeEmail(req.body.email);
    const phone = normalizePhone(req.body.phone);
    const projectType = cleanText(req.body.projectType, 100);
    const timeline = cleanText(req.body.timeline, 100);
    const message = cleanText(req.body.message, 5000);
    const visitorId = cleanText(req.body.visitorId, 120);

    if (!name || !email || !phone || !projectType || !timeline || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, 10-digit phone number, project type, timeline and project details are required.",
      });
    }

    if (!isEmail(email)) {
      return res.status(400).json({ success: false, message: "Please enter a valid email address." });
    }

    if (!/^\d{10}$/.test(phone)) {
      return res.status(400).json({ success: false, message: "Please enter a valid 10-digit phone number." });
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

    let emailSent = true;
    try {
      await sendEnquiryMail(enquiry);
    } catch (mailError) {
      emailSent = false;
      console.error("Owner enquiry email failed:", mailError);
    }

    return res.status(201).json({
      success: true,
      emailSent,
      message: emailSent
        ? "Your project enquiry has been sent successfully."
        : "Your project enquiry has been saved, but the email notification could not be sent.",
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

    let emailSent = true;
    try {
      await sendQuickLeadMail(lead);
    } catch (mailError) {
      emailSent = false;
      console.error("Quick lead email failed:", mailError);
    }

    return res.status(201).json({
      success: true,
      emailSent,
      message: emailSent
        ? "Thanks! I will get back to you soon."
        : "Thanks! Your email has been saved successfully.",
    });
  } catch (error) {
    next(error);
  }
}
