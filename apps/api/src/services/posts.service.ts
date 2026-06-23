import { postsRepository } from "../repositories/posts.repository";

export class PostsService {
  async getAllPosts(onlyPublished = true) {
    const posts = await postsRepository.findAll();
    if (onlyPublished) {
      return posts.filter((p: any) => p.published === true);
    }
    return posts;
  }

  async getPostBySlug(slug: string, onlyPublished = true) {
    const post = await postsRepository.findBySlug(slug);
    if (!post) throw new Error("Post not found");
    if (onlyPublished && !post.published) {
      throw new Error("Post not found");
    }
    // Background execution to increment views
    postsRepository.incrementViews(slug);
    return post;
  }

  async createPost(data: any) {
    return await postsRepository.create(data);
  }

  async updatePost(id: string, data: any) {
    const post = await postsRepository.findById(id);
    if (!post) throw new Error("Post not found");
    return await postsRepository.update(id, data);
  }

  async deletePost(id: string) {
    const post = await postsRepository.findById(id);
    if (!post) throw new Error("Post not found");
    return await postsRepository.deleteById(id);
  }

  async likePost(slug: string) {
    const post = await postsRepository.findBySlug(slug);
    if (!post) throw new Error("Post not found");
    return await postsRepository.incrementLikes(slug);
  }
}

export const postsService = new PostsService();
