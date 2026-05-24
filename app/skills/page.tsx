import type { Metadata } from "next";
import { skills, mlDemos } from "@/content/portfolio-data";
import RadarChart from "@/components/skills/RadarChart";
import LearningLog from "@/components/skills/LearningLog";
import MLDemo from "@/components/skills/MLDemo";
import SkillGlobeClient from "@/components/skills/SkillGlobeClient";

export const metadata: Metadata = {
  title: "Skills",
};

const categories = Array.from(new Set(skills.map((s) => s.category)));

export default function SkillsPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12">
          <h1
            className="text-4xl sm:text-5xl font-light text-ink mb-4"
            style={{ letterSpacing: "-1px" }}
          >
            Skills Lab
          </h1>
          <p className="text-ink-mute text-lg max-w-2xl">
            An interactive overview of my technical expertise — from model
            training to production deployment.
          </p>
        </div>

        {/* Globe + Radar layout */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div>
            <h2 className="text-xl font-medium text-ink mb-4">
              Skill Constellation
            </h2>
            <SkillGlobeClient />
            <p className="text-xs text-ink-mute mt-2 text-center">
              Drag to explore · Color-coded by category
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium text-ink mb-4">
              Proficiency Radar
            </h2>
            <RadarChart />

            {/* Legend */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[
                { color: "#533afd", label: "ML Frameworks" },
                { color: "#f96bee", label: "LLM Tools" },
                { color: "#ea2261", label: "Languages" },
                { color: "#003770", label: "Infrastructure" },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-ink-mute">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ background: color }}
                  />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skill bars by category */}
        <div className="mb-16">
          <h2 className="text-2xl font-light text-ink mb-8" style={{ letterSpacing: "-0.4px" }}>
            Technology Stack
          </h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {categories.map((category) => {
              const catSkills = skills.filter((s) => s.category === category);
              return (
                <div
                  key={category}
                  className="p-6 rounded-2xl border"
                  style={{ borderColor: "#e3e8ee", background: "white" }}
                >
                  <h3 className="font-semibold text-ink mb-4 text-sm uppercase tracking-wider">
                    {category}
                  </h3>
                  <div className="space-y-3">
                    {catSkills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-ink-secondary">{skill.name}</span>
                          <span className="text-ink-mute tnum">{skill.level}%</span>
                        </div>
                        <div
                          className="h-1.5 rounded-full overflow-hidden"
                          style={{ background: "#e3e8ee" }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${skill.level}%`,
                              background:
                                "linear-gradient(90deg, #533afd, #665efd)",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ML Demo Sandbox */}
        <div className="mb-16">
          <div className="mb-6">
            <h2
              className="text-2xl font-light text-ink"
              style={{ letterSpacing: "-0.4px" }}
            >
              Live ML Inference
            </h2>
            <p className="text-ink-mute mt-1">
              Try real model inference powered by HuggingFace
            </p>
          </div>
          <MLDemo demos={mlDemos} />
        </div>

        {/* Learning Log */}
        <div>
          <div className="mb-6">
            <h2
              className="text-2xl font-light text-ink"
              style={{ letterSpacing: "-0.4px" }}
            >
              Currently Learning
            </h2>
            <p className="text-ink-mute mt-1">
              Active research areas and skill development
            </p>
          </div>
          <div
            className="p-6 rounded-2xl border"
            style={{ borderColor: "#e3e8ee", background: "white" }}
          >
            <LearningLog />
          </div>
        </div>
      </div>
    </div>
  );
}
