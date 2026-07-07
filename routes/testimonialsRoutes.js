import { Router } from "express";
import { testimonials } from "../data/testimonials.js";

const router = Router();

// GET /api/testimonials
router.get("/", (req, res) => {
  res.status(200).json({ success: true, count: testimonials.length, data: testimonials });
});

export default router;
