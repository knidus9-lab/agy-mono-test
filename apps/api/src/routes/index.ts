import { Router } from "express";
import authRoutes from "./auth.routes";
import projectRoutes from "./projects.routes";
import postRoutes from "./posts.routes";
import messageRoutes from "./messages.routes";

export const router: Router = Router();

router.use("/auth", authRoutes);
router.use("/projects", projectRoutes);
router.use("/posts", postRoutes);
router.use("/messages", messageRoutes);
