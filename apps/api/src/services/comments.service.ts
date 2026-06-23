import { commentsRepository } from "../repositories/comments.repository";
import { postsRepository } from "../repositories/posts.repository";

export class CommentsService {
  async getCommentsByPostSlug(slug: string) {
    const post = await postsRepository.findBySlug(slug);
    if (!post) throw new Error("Post not found");
    return await commentsRepository.findByPostSlug(slug);
  }

  async createComment(slug: string, data: any) {
    const post = await postsRepository.findBySlug(slug);
    if (!post) throw new Error("Post not found");
    return await commentsRepository.create(slug, data);
  }
}

export const commentsService = new CommentsService();
