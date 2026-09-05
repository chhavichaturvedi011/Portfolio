import { Router } from "express";
import { getStats } from "../controllers/analyticsController.js";
import { requireAdminKey } from "../middleware/adminAuth.js";

const router = Router();
router.get("/stats", requireAdminKey, getStats);
export default router;
