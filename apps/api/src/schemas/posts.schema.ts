import { z } from "zod";

export const createPostSchema = z.object({
  body: z.object({
    title: z.string().min(3, "Title must be at least 3 characters long"),
    slug: z.string().min(3, "Slug must be at least 3 characters long"),
    content: z.string().min(10, "Content body must be at least 10 characters long"),
    summary: z.string().min(5, "Summary must be at least 5 characters long"),
    published: z.boolean().default(false),
    tags: z.array(z.string()).min(1, "Include at least one tag"),
  }),
});

export const updatePostSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Post ID is required"),
  }),
  body: z.object({
    title: z.string().min(3, "Title must be at least 3 characters").optional(),
    slug: z.string().min(3, "Slug must be at least 3 characters").optional(),
    content: z.string().min(10, "Content must be at least 10 characters").optional(),
    summary: z.string().min(5, "Summary must be at least 5 characters").optional(),
    published: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
  }),
});
