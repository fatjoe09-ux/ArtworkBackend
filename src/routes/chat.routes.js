import { Router } from "express";
import { chat } from "../controllers/chat.controller.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.post("/", requireAuth, chat);

export default router;