import type { Metadata } from "next";
import { getAllPosts, getAllTags, groupBySeries } from "@/lib/mdx";
import { blogMeta } from "@/content/portfolio-data";
import BlogCard from "@/components/blog/BlogCard";
import SeriesGroup from "@/components/blog/SeriesGroup";
import type { BlogPost } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical writing on AI/ML engineering, LLMs, computer vision, and MLOps.",
};

export default async function BlogPage() {
  // Try to read real MDX files; fall back to portfolio-data blogMeta
  let posts: BlogPost[] = await getAllPosts();

  if (posts.length === 0) {
    // Use static blog meta as fallback
    posts = blogMeta.map((meta) => ({
      slug: meta.slug,
      frontmatter: {
        title: meta.title,
        excerpt: meta.excerpt,
        date: meta.date,
        readTime: meta.readTime,
        tags: meta.tags,
        series: meta.series ?? undefined,
        seriesOrder: meta.seriesOrder ?? undefined,
        image: meta.image,
      },
      content: "",
    }));
  }

  const allTags = getAllTags(posts);
  const seriesGroups = groupBySeries(posts);
  const hasSeries = Object.keys(seriesGroups).length > 0;

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12">
          <h1
            className="text-4xl sm:text-5xl font-light text-ink mb-4"
            style={{ letterSpacing: "-1px" }}
          >
            Blog
          </h1>
          <p className="text-ink-mute text-lg">
            Technical writing on LLMs, RAG, computer vision, and production ML.
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-10">
          {allTags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-pill text-sm cursor-pointer transition-colors"
              style={{
                background: "rgba(83,58,253,0.08)",
                color: "#533afd",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Series groups */}
        {hasSeries && (
          <div className="mb-10">
            <h2 className="text-lg font-semibold text-ink mb-4">Series</h2>
            {Object.entries(seriesGroups).map(([name, seriesPosts]) => (
              <SeriesGroup key={name} seriesName={name} posts={seriesPosts} />
            ))}
          </div>
        )}

        {/* All posts */}
        <div>
          <h2 className="text-lg font-semibold text-ink mb-6">All Posts</h2>
          <div className="space-y-4">
            {posts.map((post, i) => (
              <BlogCard
                key={post.slug}
                slug={post.slug}
                title={post.frontmatter.title}
                excerpt={post.frontmatter.excerpt}
                date={post.frontmatter.date}
                readTime={post.frontmatter.readTime}
                tags={post.frontmatter.tags}
                series={post.frontmatter.series}
                seriesOrder={post.frontmatter.seriesOrder}
                image={post.frontmatter.image}
                index={i}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
