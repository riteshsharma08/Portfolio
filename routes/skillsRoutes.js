import { Router } from "express";
import { skills } from "../data/skills.js";

const router = Router();

// GET /api/skills
router.get("/", (req, res) => {
  res.status(200).json({ success: true, count: skills.length, data: skills });
});

export default router;
