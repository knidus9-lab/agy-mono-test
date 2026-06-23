import { z } from "zod";

export const createCommentSchema = z.object({
  params: z.object({
    slug: z.string().min(1, "Post slug is required"),
  }),
  body: z.object({
    name: z.string().min(2, "Name must be at least 2 characters long"),
    email: z.string().email("Invalid email address format"),
    content: z.string().min(3, "Comment content must be at least 3 characters long"),
  }),
});
