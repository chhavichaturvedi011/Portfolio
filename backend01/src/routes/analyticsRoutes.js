import { Router } from "express";
import rateLimit from "express-rate-limit";
import { recordVisit } from "../controllers/analyticsController.js";

const router = Router();
const analyticsLimiter = rateLimit({ windowMs: 60 * 1000, limit: 40, standardHeaders: "draft-7", legacyHeaders: false });
router.post("/visit", analyticsLimiter, recordVisit);
export default router;
