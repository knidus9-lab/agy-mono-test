import { z } from "zod";

export const createProjectSchema = z.object({
  body: z.object({
    title: z.string().min(2, "Title must be at least 2 characters long"),
    description: z.string().min(10, "Description must be at least 10 characters long"),
    imageUrl: z.string().url("Invalid image URL format").optional().nullable(),
    demoUrl: z.string().url("Invalid demo URL format").optional().nullable(),
    githubUrl: z.string().url("Invalid GitHub URL format").optional().nullable(),
    technologies: z.array(z.string()).min(1, "Specify at least one technology"),
    featured: z.boolean().default(false),
  }),
});

export const updateProjectSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Project ID is required"),
  }),
  body: z.object({
    title: z.string().min(2, "Title must be at least 2 characters long").optional(),
    description: z.string().min(10, "Description must be at least 10 characters long").optional(),
    imageUrl: z.string().url().optional().nullable(),
    demoUrl: z.string().url().optional().nullable(),
    githubUrl: z.string().url().optional().nullable(),
    technologies: z.array(z.string()).optional(),
    featured: z.boolean().optional(),
  }),
});
