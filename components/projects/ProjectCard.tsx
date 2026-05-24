"use client";

import { useRef, MouseEvent } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import type { PortfolioProject } from "@/content/portfolio-data";

type Project = PortfolioProject;

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
  };

  const categoryColors: Record<string, string> = {
    LLM: "#533afd",
    CV: "#ea2261",
    Multimodal: "#f96bee",
    Research: "#003770",
    Infrastructure: "#273951",
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="rounded-2xl border bg-white cursor-pointer"
      style={{
        borderColor: "#e3e8ee",
        transition: "transform 0.15s ease, box-shadow 0.15s ease",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Card header / image area */}
      <div
        className="h-40 rounded-t-2xl flex items-center justify-center relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${categoryColors[project.category] || "#533afd"}22, ${categoryColors[project.category] || "#533afd"}11)`,
        }}
      >
        {/* Category badge */}
        <span
          className="absolute top-3 right-3 px-2 py-1 rounded-pill text-xs font-medium text-white"
          style={{
            background: categoryColors[project.category] || "#533afd",
          }}
        >
          {project.category}
        </span>

        {/* Featured badge */}
        {project.featured && (
          <span className="absolute top-3 left-3 px-2 py-1 rounded-pill text-xs font-medium flex items-center gap-1"
            style={{ background: "rgba(83,58,253,0.15)", color: "#533afd" }}>
            <Star size={10} fill="#533afd" />
            Featured
          </span>
        )}

        <div
          className="text-5xl font-light select-none"
          style={{ color: `${categoryColors[project.category] || "#533afd"}66` }}
        >
          {project.title.slice(0, 2)}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3
          className="font-semibold text-ink mb-1"
          style={{ letterSpacing: "-0.2px" }}
        >
          {project.title}
        </h3>
        <p className="text-sm text-ink-mute mb-3 leading-relaxed">
          {project.tagline}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-pill text-xs"
              style={{ background: "#f6f9fc", color: "#64748d" }}
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span
              className="px-2 py-0.5 rounded-pill text-xs"
              style={{ background: "#f6f9fc", color: "#64748d" }}
            >
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* Metrics */}
        <div className="flex gap-3 mb-4">
          {Object.entries(project.metrics)
            .slice(0, 2)
            .map(([k, v]) => (
              <div key={k} className="text-center">
                <div className="text-sm font-semibold text-ink tnum">{v}</div>
                <div className="text-xs text-ink-mute capitalize">{k}</div>
              </div>
            ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-3 border-t border-hairline">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-pill transition-colors"
            style={{
              background: "#f6f9fc",
              color: "#273951",
            }}
          >
            <GithubIcon size={13} />
            GitHub
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-pill transition-colors text-white"
              style={{ background: "#533afd" }}
            >
              <ExternalLink size={13} />
              Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
