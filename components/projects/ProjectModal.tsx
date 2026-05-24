"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Star, Calendar } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import type { PortfolioProject } from "@/content/portfolio-data";

type Project = PortfolioProject;

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-[201] flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl"
              style={{ border: "1px solid #e3e8ee" }}
            >
              {/* Header image area */}
              <div
                className="h-48 rounded-t-3xl flex items-center justify-center relative"
                style={{
                  background: "linear-gradient(135deg, rgba(83,58,253,0.15), rgba(249,107,238,0.1))",
                }}
              >
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/90 hover:bg-white transition-colors"
                >
                  <X size={18} className="text-ink" />
                </button>
                {project.featured && (
                  <span
                    className="absolute top-4 left-4 px-3 py-1 rounded-pill text-xs font-medium flex items-center gap-1"
                    style={{ background: "#533afd", color: "white" }}
                  >
                    <Star size={11} fill="white" />
                    Featured
                  </span>
                )}
                <div
                  className="text-7xl font-light"
                  style={{ color: "rgba(83,58,253,0.3)" }}
                >
                  {project.title.slice(0, 2)}
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h2
                      className="text-2xl font-light text-ink"
                      style={{ letterSpacing: "-0.6px" }}
                    >
                      {project.title}
                    </h2>
                    <p className="text-ink-mute mt-1">{project.tagline}</p>
                  </div>
                  <div className="flex items-center gap-1 text-ink-mute text-sm flex-shrink-0">
                    <Calendar size={14} />
                    {project.year}
                  </div>
                </div>

                <p className="text-ink-secondary leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Metrics */}
                <div
                  className="grid grid-cols-3 gap-4 p-4 rounded-2xl mb-6"
                  style={{ background: "#f6f9fc" }}
                >
                  {Object.entries(project.metrics).map(([k, v]) => (
                    <div key={k} className="text-center">
                      <div
                        className="text-xl font-semibold tnum"
                        style={{ color: "#533afd" }}
                      >
                        {v}
                      </div>
                      <div className="text-xs text-ink-mute capitalize">{k}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-pill text-sm"
                      style={{
                        background: "rgba(83,58,253,0.08)",
                        color: "#533afd",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-pill font-medium transition-all hover:opacity-90"
                    style={{
                      background: "#0d253d",
                      color: "white",
                    }}
                  >
                    <GithubIcon size={16} />
                    View on GitHub
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-pill font-medium transition-all hover:opacity-90"
                      style={{ background: "#533afd", color: "white" }}
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
