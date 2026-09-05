import { Router } from "express";
import rateLimit from "express-rate-limit";
import { createEnquiry, createQuickLead } from "../controllers/contactController.js";

const router = Router();
const contactLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: "draft-7", legacyHeaders: false });
const quickLeadLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 12, standardHeaders: "draft-7", legacyHeaders: false });

router.post("/", contactLimiter, createEnquiry);
router.post("/quick-lead", quickLeadLimiter, createQuickLead);

export default router;
