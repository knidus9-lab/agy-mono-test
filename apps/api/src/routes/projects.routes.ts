import { Router } from "express";
import { getProjects, createProject, updateProject, deleteProject } from "../controllers/projects.controller";
import { authenticateToken } from "../middleware/auth";
import { validateRequest } from "../middleware/validate";
import { createProjectSchema, updateProjectSchema } from "../schemas/projects.schema";

const router: Router = Router();

router.get("/", getProjects);
router.post("/", authenticateToken, validateRequest(createProjectSchema), createProject);
router.put("/:id", authenticateToken, validateRequest(updateProjectSchema), updateProject);
router.delete("/:id", authenticateToken, deleteProject);

export default router;
