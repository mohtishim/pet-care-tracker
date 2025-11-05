import express from "express";
import { getStats } from "../controller/StatsController.js";
import { protect } from "../Middleware/AuthMiddleware.js";

const router = express.Router();

// ✅ Get dashboard stats for logged-in user
router.get("/", protect, getStats);

export default router;
