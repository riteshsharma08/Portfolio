import { Router } from "express";
import { submitContact, getMessages } from "../controllers/contactController.js";

const router = Router();

// POST /api/contact
router.post("/", submitContact);

// GET /api/contact  (admin utility to view stored messages)
router.get("/", getMessages);

export default router;
