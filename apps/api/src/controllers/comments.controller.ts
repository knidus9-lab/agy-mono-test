import { Request, Response } from "express";
import { commentsService } from "../services/comments.service";

export const getComments = async (req: Request, res: Response) => {
  const { slug } = req.params;
  try {
    const comments = await commentsService.getCommentsByPostSlug(slug);
    res.json(comments);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
};

export const createComment = async (req: Request, res: Response) => {
  const { slug } = req.params;
  const { name, email, content } = req.body;
  try {
    const comment = await commentsService.createComment(slug, { name, email, content });
    res.status(201).json(comment);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
