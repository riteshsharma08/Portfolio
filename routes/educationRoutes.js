import { Router } from "express";
import { education } from "../data/education.js";

const router = Router();

// GET /api/education
router.get("/", (req, res) => {
  res.status(200).json({ success: true, count: education.length, data: education });
});

export default router;