"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { timeline } from "@/content/portfolio-data";
import { Briefcase, GraduationCap } from "lucide-react";

export default function Timeline() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2
            className="text-3xl sm:text-4xl font-light text-ink"
            style={{ letterSpacing: "-0.6px" }}
          >
            Career Timeline
          </h2>
          <p className="text-ink-mute mt-2">
            From research labs to production systems
          </p>
        </motion.div>
      </div>

      {/* Horizontal scroll on desktop */}
      <div
        ref={scrollRef}
        className="hidden md:flex gap-6 px-4 sm:px-6 overflow-x-auto pb-4 scrollbar-thin"
        style={{ maxWidth: "100vw", paddingLeft: "max(1.5rem, calc((100vw - 1152px) / 2))" }}
      >
        {timeline.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex-shrink-0 w-72 p-6 rounded-2xl border group hover:shadow-lg transition-all"
            style={{
              borderColor: "#e3e8ee",
              background: "white",
            }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-start gap-3 mb-4">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background:
                    item.type === "work"
                      ? "rgba(83,58,253,0.1)"
                      : "rgba(234,34,97,0.1)",
                }}
              >
                {item.type === "work" ? (
                  <Briefcase size={16} style={{ color: "#533afd" }} />
                ) : (
                  <GraduationCap size={16} style={{ color: "#ea2261" }} />
                )}
              </div>
              <div>
                <div className="text-xs text-ink-mute font-medium">{item.period}</div>
                <div className="text-sm font-semibold text-ink mt-0.5">{item.role}</div>
                <div className="text-sm text-primary">{item.company}</div>
              </div>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed mb-4">
              {item.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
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
          </motion.div>
        ))}
      </div>

      {/* Vertical on mobile */}
      <div className="md:hidden max-w-6xl mx-auto px-4 sm:px-6 space-y-4 mt-4">
        {timeline.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="p-5 rounded-2xl border"
            style={{ borderColor: "#e3e8ee", background: "white" }}
          >
            <div className="flex items-start gap-3 mb-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background:
                    item.type === "work"
                      ? "rgba(83,58,253,0.1)"
                      : "rgba(234,34,97,0.1)",
                }}
              >
                {item.type === "work" ? (
                  <Briefcase size={14} style={{ color: "#533afd" }} />
                ) : (
                  <GraduationCap size={14} style={{ color: "#ea2261" }} />
                )}
              </div>
              <div>
                <div className="text-xs text-ink-mute">{item.period}</div>
                <div className="font-semibold text-ink text-sm">{item.role}</div>
                <div className="text-sm text-primary">{item.company}</div>
              </div>
            </div>
            <p className="text-sm text-ink-secondary">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
