import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import StatsCounter from "@/components/home/StatsCounter";
import Timeline from "@/components/home/Timeline";
import LiveTicker from "@/components/home/LiveTicker";
import { projects, personal } from "@/content/portfolio-data";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";

export const metadata: Metadata = {
  title: "Harshil Mehta | AI/ML Engineer",
};

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <Hero />

      {/* Stats */}
      <StatsCounter />

      {/* About snapshot */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Photo side */}
            <div className="flex justify-center md:justify-end">
              <div className="relative">
                {/* Portrait container — taller than wide so the headshot isn't cropped */}
                <div
                  className="relative w-72 rounded-3xl overflow-hidden"
                  style={{
                    height: "360px",
                    boxShadow: "0 0 0 3px #533afd, 0 0 0 8px rgba(83,58,253,0.18)",
                  }}
                >
                  <Image
                    src={personal.avatarUrl}
                    alt={personal.name}
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
                {/* Decorative accents */}
                <div
                  className="absolute -bottom-3 -right-3 w-16 h-16 rounded-2xl"
                  style={{ background: "#533afd", opacity: 0.15 }}
                />
                <div
                  className="absolute -top-3 -left-3 w-10 h-10 rounded-full"
                  style={{ background: "#f96bee", opacity: 0.2 }}
                />
              </div>
            </div>

            {/* Text side */}
            <div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-pill text-xs font-medium mb-4"
                style={{
                  background: "rgba(83,58,253,0.08)",
                  color: "#533afd",
                }}
              >
                About Me
              </div>
              <h2
                className="text-3xl sm:text-4xl font-light text-ink mb-4"
                style={{ letterSpacing: "-0.6px" }}
              >
                Turning Research into
                <br />
                <span style={{ color: "#533afd" }}>Real-World Impact</span>
              </h2>
              <p className="text-ink-secondary leading-relaxed mb-4">
                {personal.bio}
              </p>
              <p className="text-ink-mute text-sm mb-6">
                Based in {personal.location} · Open to remote &amp; on-site
                roles
              </p>
              <div className="flex gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-pill text-sm font-medium text-white transition-all hover:opacity-90"
                  style={{ background: "#533afd" }}
                >
                  See My Work
                  <ArrowRight size={14} />
                </Link>
                <a
                  href={personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-pill text-sm font-medium transition-all hover:bg-canvas-soft"
                  style={{
                    border: "1px solid #e3e8ee",
                    color: "#273951",
                  }}
                >
                  Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Ticker */}
      <LiveTicker />

      {/* Career Timeline */}
      <Timeline />

      {/* Featured Projects */}
      <section className="py-20" style={{ background: "#f6f9fc" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2
                className="text-3xl sm:text-4xl font-light text-ink"
                style={{ letterSpacing: "-0.6px" }}
              >
                Featured Projects
              </h2>
              <p className="text-ink-mute mt-2">
                A selection of my best work
              </p>
            </div>
            <Link
              href="/projects"
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium transition-colors"
              style={{ color: "#533afd" }}
            >
              View all
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl border overflow-hidden transition-all hover:shadow-lg"
                style={{ borderColor: "#e3e8ee" }}
              >
                {/* Header */}
                <div
                  className="h-32 flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, rgba(83,58,253,0.1), rgba(249,107,238,0.06))`,
                  }}
                >
                  <span
                    className="text-4xl font-light"
                    style={{ color: "rgba(83,58,253,0.4)" }}
                  >
                    {project.title.slice(0, 2)}
                  </span>
                </div>
                {/* Content */}
                <div className="p-5">
                  <h3 className="font-semibold text-ink mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-ink-mute mb-3 leading-relaxed">
                    {project.tagline}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-pill text-xs"
                        style={{
                          background: "rgba(83,58,253,0.08)",
                          color: "#533afd",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-pill"
                      style={{
                        background: "#f6f9fc",
                        color: "#273951",
                        border: "1px solid #e3e8ee",
                      }}
                    >
                      <GithubIcon size={12} />
                      GitHub
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-pill text-white"
                        style={{ background: "#533afd" }}
                      >
                        <ExternalLink size={12} />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-pill text-sm font-medium text-white"
              style={{ background: "#533afd" }}
            >
              View all projects
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
