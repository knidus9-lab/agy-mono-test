import { Request, Response } from "express";
import { postsService } from "../services/posts.service";

export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await postsService.getAllPosts(true);
    res.json(posts);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const getAdminPosts = async (req: Request, res: Response) => {
  try {
    const posts = await postsService.getAllPosts(false);
    res.json(posts);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const getPostBySlug = async (req: Request, res: Response) => {
  const { slug } = req.params;
  try {
    const post = await postsService.getPostBySlug(slug, true);
    res.json(post);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
};

export const createPost = async (req: any, res: Response) => {
  const authorId = req.userId || "";
  try {
    const post = await postsService.createPost({ ...req.body, authorId });
    res.status(201).json(post);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const updatePost = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const post = await postsService.updatePost(id, req.body);
    res.json(post);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const deletePost = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await postsService.deletePost(id);
    res.json({ success: true });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const likePost = async (req: Request, res: Response) => {
  const { slug } = req.params;
  try {
    const likes = await postsService.likePost(slug);
    res.json({ likes });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
