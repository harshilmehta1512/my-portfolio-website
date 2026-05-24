"use client";

import { motion } from "framer-motion";

interface ProjectFilterProps {
  categories: string[];
  active: string;
  onChange: (cat: string) => void;
}

export default function ProjectFilter({
  categories,
  active,
  onChange,
}: ProjectFilterProps) {
  const all = ["All", ...categories];

  return (
    <div className="flex flex-wrap gap-2">
      {all.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className="relative px-4 py-2 rounded-pill text-sm font-medium transition-colors"
          style={{
            color: active === cat ? "white" : "#64748d",
            background: active === cat ? "#533afd" : "transparent",
            border: `1px solid ${active === cat ? "#533afd" : "#e3e8ee"}`,
          }}
        >
          {active === cat && (
            <motion.div
              layoutId="filter-pill"
              className="absolute inset-0 rounded-pill"
              style={{ background: "#533afd" }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative">{cat}</span>
        </button>
      ))}
    </div>
  );
}
