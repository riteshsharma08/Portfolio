import { Router } from "express";
import { certification } from "../data/certification.js";

const router = Router();

// GET /api/certifications
router.get("/", (req, res) => {
  res.status(200).json({ success: true, count: certification.length, data: certification });
});

export default router;