import express from "express";
import { getTopRooms, getUsageAnalytics } from "../controllers/analytics.controller.js";
const router = express.Router();

router.get("/usage", getUsageAnalytics);
router.get("/top-rooms", getTopRooms);

export default router;
