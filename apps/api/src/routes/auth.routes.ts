import { Router } from "express";
import { login, setup, register } from "../controllers/auth.controller";
import { validateRequest } from "../middleware/validate";
import { loginSchema, setupSchema, registerSchema } from "../schemas/auth.schema";

const router: Router = Router();

router.post("/login", validateRequest(loginSchema), login);
router.post("/setup", validateRequest(setupSchema), setup);
router.post("/register", validateRequest(registerSchema), register);

export default router;
