import { Router } from "express";
import { projects } from "../data/projects.js";

const router = Router();

// GET /api/projects
router.get("/", (req, res) => {
  res.status(200).json({ success: true, count: projects.length, data: projects });
});

// GET /api/projects/:id
router.get("/:id", (req, res) => {
  const project = projects.find((p) => p.id === Number(req.params.id));
  if (!project) {
    return res.status(404).json({ success: false, message: "Project not found" });
  }
  res.status(200).json({ success: true, data: project });
});

export default router;
