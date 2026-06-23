import { Router } from "express";
import { getPosts, getAdminPosts, getPostBySlug, createPost, updatePost, deletePost, likePost } from "../controllers/posts.controller";
import { getComments, createComment } from "../controllers/comments.controller";
import { authenticateToken, requireRole } from "../middleware/auth";
import { validateRequest } from "../middleware/validate";
import { createPostSchema, updatePostSchema } from "../schemas/posts.schema";
import { createCommentSchema } from "../schemas/comments.schema";

const router: Router = Router();

// Post Operations
router.get("/", getPosts);
router.get("/admin/all", authenticateToken, requireRole(["ADMIN"]), getAdminPosts);
router.get("/:slug", getPostBySlug);
router.post("/", authenticateToken, requireRole(["ADMIN"]), validateRequest(createPostSchema), createPost);
router.put("/:id", authenticateToken, requireRole(["ADMIN"]), validateRequest(updatePostSchema), updatePost);
router.delete("/:id", authenticateToken, requireRole(["ADMIN"]), deletePost);
router.post("/:slug/like", likePost);

// Comment Operations
router.get("/:slug/comments", getComments);
router.post("/:slug/comments", authenticateToken, requireRole(["SUBSCRIBER", "ADMIN"]), validateRequest(createCommentSchema), createComment);

export default router;
