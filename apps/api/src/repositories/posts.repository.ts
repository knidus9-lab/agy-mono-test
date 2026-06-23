import { db } from "@repo/db";
import { postModel } from "../data/mock-data";

export class PostsRepository {
  async findAll() {
    try {
      return await db.post.findMany({
        include: { author: { select: { name: true } }, tags: true },
        orderBy: { createdAt: "desc" },
      });
    } catch {
      return postModel.getAll();
    }
  }

  async findBySlug(slug: string) {
    try {
      return await db.post.findUnique({
        where: { slug },
        include: { author: { select: { name: true } }, tags: true },
      });
    } catch {
      return postModel.getBySlug(slug);
    }
  }

  async findById(id: string) {
    try {
      return await db.post.findUnique({
        where: { id },
        include: { author: { select: { name: true } }, tags: true },
      });
    } catch {
      return postModel.getAll().find((p) => p.id === id) || null;
    }
  }

  async create(data: {
    title: string;
    slug: string;
    content: string;
    summary: string;
    published?: boolean;
    authorId: string;
    tags: string[];
  }) {
    const { title, slug, content, summary, published, authorId, tags } = data;
    try {
      return await db.post.create({
        data: {
          title,
          slug,
          content,
          summary,
          published,
          authorId,
          tags: {
            connectOrCreate: tags.map((t: string) => ({
              where: { name: t },
              create: { name: t },
            })),
          },
        },
        include: { tags: true },
      });
    } catch {
      return postModel.add({ title, slug, content, summary, published: published ?? false, tags: tags || [] });
    }
  }

  async update(
    id: string,
    data: {
      title?: string;
      slug?: string;
      content?: string;
      summary?: string;
      published?: boolean;
    }
  ) {
    try {
      return await db.post.update({
        where: { id },
        data,
      });
    } catch {
      return postModel.update(id, data);
    }
  }

  async deleteById(id: string) {
    try {
      await db.post.delete({ where: { id } });
      return true;
    } catch {
      return postModel.delete(id);
    }
  }

  async incrementLikes(slug: string) {
    try {
      const post = await db.post.update({
        where: { slug },
        data: { likeCount: { increment: 1 } },
      });
      return post.likeCount;
    } catch {
      return postModel.like(slug);
    }
  }

  async incrementViews(slug: string) {
    try {
      await db.post.update({
        where: { slug },
        data: { viewCount: { increment: 1 } },
      });
    } catch {}
  }
}

export const postsRepository = new PostsRepository();
