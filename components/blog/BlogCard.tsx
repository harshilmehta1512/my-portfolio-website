"use client";

import Link from "next/link";
import { Clock, Tag, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: number;
  tags: string[];
  series?: string;
  seriesOrder?: number;
  image?: string;
  index?: number;
}

export default function BlogCard({
  slug,
  title,
  excerpt,
  date,
  readTime,
  tags,
  series,
  seriesOrder,
  index = 0,
}: BlogCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Link href={`/blog/${slug}`} className="block group">
        <div
          className="p-6 rounded-2xl border bg-white transition-all group-hover:shadow-lg group-hover:border-primary/30"
          style={{ borderColor: "#e3e8ee" }}
        >
          {/* Series badge */}
          {series && (
            <div className="flex items-center gap-1.5 mb-3">
              <BookOpen size={12} style={{ color: "#533afd" }} />
              <span className="text-xs font-medium" style={{ color: "#533afd" }}>
                {series} · Part {seriesOrder}
              </span>
            </div>
          )}

          <h3
            className="text-lg font-medium text-ink mb-2 group-hover:text-primary transition-colors"
            style={{ letterSpacing: "-0.2px" }}
          >
            {title}
          </h3>

          <p className="text-sm text-ink-mute leading-relaxed mb-4 line-clamp-2">
            {excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-pill text-xs flex items-center gap-1"
                style={{ background: "rgba(83,58,253,0.08)", color: "#533afd" }}
              >
                <Tag size={9} />
                {tag}
              </span>
            ))}
          </div>

          {/* Meta */}
          <div className="flex items-center justify-between text-xs text-ink-mute">
            <time dateTime={date}>{formattedDate}</time>
            <div className="flex items-center gap-1">
              <Clock size={12} />
              {readTime} min read
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
