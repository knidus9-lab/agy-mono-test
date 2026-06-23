import React from "react";
import { ArrowRight, Eye, ThumbsUp } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@repo/ui";

interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  viewCount: number;
  likeCount: number;
  createdAt: string;
  author?: { name: string };
  tags: string[];
}

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

  return (
    <Card className="group hover:border-primary/30 transition-all duration-300">
      <CardHeader className="p-6">
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-3 font-light">
          <span>{formatDate(post.createdAt)}</span>
          <span className="w-1 h-1 rounded-full bg-slate-700" />
          <span>By {post.author?.name || "Alex"}</span>
        </div>

        <a href={`/posts/${post.slug}`} className="group-hover:text-primary transition-colors duration-200 block">
          <CardTitle className="text-2xl font-bold">{post.title}</CardTitle>
        </a>

        <CardDescription className="text-muted-foreground font-light mt-3 text-base leading-relaxed">
          {post.summary}
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 pb-4">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs border border-primary/20">
              #{tag}
            </span>
          ))}
        </div>
      </CardContent>

      <CardFooter className="px-6 py-4 border-t border-border flex items-center justify-between">
        <a
          href={`/posts/${post.slug}`}
          className="inline-flex items-center text-sm text-primary font-semibold hover:opacity-85 gap-1.5"
        >
          Read Article <ArrowRight className="w-4 h-4" />
        </a>

        <div className="flex items-center gap-4 text-muted-foreground text-xs font-light">
          <span className="flex items-center gap-1">
            <Eye className="w-4 h-4" /> {post.viewCount} views
          </span>
          <span className="flex items-center gap-1">
            <ThumbsUp className="w-3.5 h-3.5" /> {post.likeCount} likes
          </span>
        </div>
      </CardFooter>
    </Card>
  );
}
