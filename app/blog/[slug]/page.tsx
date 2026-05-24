import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPostBySlug, getAllPosts } from "@/lib/mdx";
import { blogMeta } from "@/content/portfolio-data";
import ReadingProgress from "@/components/blog/ReadingProgress";
import Link from "next/link";
import { ArrowLeft, Clock, Tag, BookOpen } from "lucide-react";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  const meta = blogMeta.find((m) => m.slug === slug);

  const title = post?.frontmatter.title ?? meta?.title ?? "Post";
  const description = post?.frontmatter.excerpt ?? meta?.excerpt ?? "";

  return {
    title,
    description,
  };
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  const fromMeta = blogMeta.map((m) => ({ slug: m.slug }));
  const fromFiles = posts.map((p) => ({ slug: p.slug }));
  // Merge, deduplicate
  const all = [...fromFiles, ...fromMeta];
  const unique = Array.from(new Map(all.map((p) => [p.slug, p])).values());
  return unique;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  // Try to get MDX file first
  const post = await getPostBySlug(slug);

  // Fall back to blogMeta
  const meta = blogMeta.find((m) => m.slug === slug);

  if (!post && !meta) {
    notFound();
  }

  const frontmatter = post?.frontmatter ?? {
    title: meta!.title,
    excerpt: meta!.excerpt,
    date: meta!.date,
    readTime: meta!.readTime,
    tags: meta!.tags,
    series: meta?.series ?? undefined,
    seriesOrder: meta?.seriesOrder ?? undefined,
  };

  const formattedDate = new Date(frontmatter.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const content = post?.content ?? `# ${frontmatter.title}\n\n${frontmatter.excerpt}\n\n> This post is coming soon. Check back later!\n`;

  return (
    <>
      <ReadingProgress />

      <div className="min-h-screen py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-ink-mute hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to Blog
          </Link>

          {/* Header */}
          <header className="mb-10">
            {frontmatter.series && (
              <div className="flex items-center gap-1.5 mb-3">
                <BookOpen size={14} style={{ color: "#533afd" }} />
                <span className="text-sm font-medium" style={{ color: "#533afd" }}>
                  {frontmatter.series} · Part {frontmatter.seriesOrder}
                </span>
              </div>
            )}

            <h1
              className="text-3xl sm:text-4xl font-light text-ink mb-4"
              style={{ letterSpacing: "-0.8px" }}
            >
              {frontmatter.title}
            </h1>

            <p className="text-ink-mute text-lg mb-5">{frontmatter.excerpt}</p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-ink-mute">
              <time dateTime={frontmatter.date}>{formattedDate}</time>
              <div className="flex items-center gap-1">
                <Clock size={14} />
                {frontmatter.readTime} min read
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {frontmatter.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-pill text-xs flex items-center gap-1"
                  style={{
                    background: "rgba(83,58,253,0.08)",
                    color: "#533afd",
                  }}
                >
                  <Tag size={9} />
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {/* Divider */}
          <div className="h-px mb-10" style={{ background: "#e3e8ee" }} />

          {/* MDX Content */}
          <article className="prose prose-lg max-w-none">
            <MDXRemote source={content} />
          </article>

          {/* Footer */}
          <div className="mt-16 pt-8 border-t border-hairline">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors"
              style={{ color: "#533afd" }}
            >
              <ArrowLeft size={14} />
              Back to all posts
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
