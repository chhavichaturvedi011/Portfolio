import Visit from "../models/Visit.js";
import Enquiry from "../models/Enquiry.js";
import QuickLead from "../models/QuickLead.js";
import { sendVisitAlert } from "../services/mailer.js";
import { hashIp, deviceFromUserAgent } from "../utils/analytics.js";
import { cleanText } from "../utils/sanitize.js";

export async function recordVisit(req, res, next) {
  try {
    const visitorId = cleanText(req.body.visitorId, 120);
    const sessionId = cleanText(req.body.sessionId, 120);
    if (!visitorId || !sessionId) {
      return res.status(400).json({ success: false, message: "visitorId and sessionId are required." });
    }

    const existing = await Visit.findOne({ sessionId }).lean();
    if (existing) return res.json({ success: true, duplicate: true });

    const userAgent = cleanText(req.headers["user-agent"], 500);
    const visit = await Visit.create({
      visitorId,
      sessionId,
      page: cleanText(req.body.page, 500) || "/",
      referrer: cleanText(req.body.referrer, 500) || "direct",
      userAgent,
      device: deviceFromUserAgent(userAgent),
      ipHash: hashIp(req.ip),
    });

    sendVisitAlert(visit).catch((error) => console.warn("Visit alert failed:", error.message));
    return res.status(201).json({ success: true });
  } catch (error) {
    if (error?.code === 11000) return res.json({ success: true, duplicate: true });
    next(error);
  }
}

export async function getStats(req, res, next) {
  try {
    const [totalVisits, uniqueVisitors, enquiries, quickLeads, leads, deviceBreakdown, recentEnquiries] = await Promise.all([
      Visit.countDocuments(),
      Visit.distinct("visitorId").then((ids) => ids.length),
      Enquiry.countDocuments(),
      QuickLead.countDocuments(),
      Visit.countDocuments({ hasEnquiry: true }),
      Visit.aggregate([{ $group: { _id: "$device", count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
      Enquiry.find().sort({ createdAt: -1 }).limit(20).select("name email phone projectType status createdAt").lean(),
    ]);

    return res.json({
      success: true,
      stats: {
        totalVisits,
        uniqueVisitors,
        enquiries,
        quickLeads,
        totalLeads: enquiries + quickLeads,
        leadVisits: leads,
        conversionRate: totalVisits ? Number((((enquiries + quickLeads) / totalVisits) * 100).toFixed(2)) : 0,
        deviceBreakdown,
      },
      recentEnquiries,
    });
  } catch (error) {
    next(error);
  }
}
