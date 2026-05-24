"use client";

import Link from "next/link";
import { BookOpen, ChevronRight } from "lucide-react";
import type { BlogPost } from "@/lib/mdx";

interface SeriesGroupProps {
  seriesName: string;
  posts: BlogPost[];
}

export default function SeriesGroup({ seriesName, posts }: SeriesGroupProps) {
  return (
    <div
      className="p-6 rounded-2xl border mb-6"
      style={{ borderColor: "#e3e8ee", background: "rgba(83,58,253,0.03)" }}
    >
      <div className="flex items-center gap-2 mb-4">
        <BookOpen size={18} style={{ color: "#533afd" }} />
        <h3 className="font-semibold text-ink">{seriesName}</h3>
        <span
          className="ml-auto text-xs px-2 py-0.5 rounded-pill"
          style={{ background: "rgba(83,58,253,0.1)", color: "#533afd" }}
        >
          {posts.length} parts
        </span>
      </div>
      <div className="space-y-2">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="flex items-center gap-3 group"
          >
            <span
              className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
              style={{ background: "rgba(83,58,253,0.15)", color: "#533afd" }}
            >
              {post.frontmatter.seriesOrder}
            </span>
            <span className="text-sm text-ink group-hover:text-primary transition-colors">
              {post.frontmatter.title}
            </span>
            <ChevronRight
              size={14}
              className="ml-auto text-ink-mute group-hover:text-primary transition-colors"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
