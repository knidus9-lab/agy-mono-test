import { db } from "@repo/db";
import { commentModel } from "../data/mock-data";

export class CommentsRepository {
  async findByPostSlug(slug: string) {
    try {
      return await db.comment.findMany({
        where: { post: { slug }, approved: true },
        orderBy: { createdAt: "desc" },
      });
    } catch {
      return commentModel.getByPostSlug(slug);
    }
  }

  async create(slug: string, data: { name: string; email: string; content: string }) {
    try {
      const post = await db.post.findUnique({ where: { slug } });
      if (!post) throw new Error("Post not found");
      return await db.comment.create({
        data: {
          name: data.name,
          email: data.email,
          content: data.content,
          postId: post.id,
        },
      });
    } catch {
      return commentModel.add({ slug, ...data });
    }
  }
}

export const commentsRepository = new CommentsRepository();
