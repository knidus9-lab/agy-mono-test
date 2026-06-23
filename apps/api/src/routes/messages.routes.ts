import { Router } from "express";
import { getMessages, createMessage } from "../controllers/messages.controller";
import { authenticateToken } from "../middleware/auth";
import { validateRequest } from "../middleware/validate";
import { createMessageSchema } from "../schemas/messages.schema";

const router: Router = Router();

router.post("/", validateRequest(createMessageSchema), createMessage);
router.get("/", authenticateToken, getMessages);

export default router;
