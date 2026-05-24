"use client";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const learningItems = [
  { title: "Mamba / State Space Models", progress: 65, status: "In Progress" },
  { title: "Diffusion Model Fine-tuning", progress: 80, status: "Advanced" },
  { title: "CUDA Kernel Optimization", progress: 45, status: "Learning" },
  { title: "Mixture of Experts (MoE)", progress: 70, status: "In Progress" },
  { title: "Speculative Decoding", progress: 55, status: "Learning" },
  { title: "Constitutional AI / RLHF", progress: 85, status: "Advanced" },
];

const statusColors: Record<string, string> = {
  Learning: "#f96bee",
  "In Progress": "#533afd",
  Advanced: "#10b981",
};

export default function LearningLog() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div ref={ref} className="space-y-4">
      {learningItems.map((item, i) => (
        <div key={item.title}>
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-sm font-medium text-ink">{item.title}</span>
            <span
              className="text-xs px-2 py-0.5 rounded-pill font-medium"
              style={{
                background: `${statusColors[item.status]}15`,
                color: statusColors[item.status],
              }}
            >
              {item.status}
            </span>
          </div>
          <div
            className="h-1.5 rounded-full overflow-hidden"
            style={{ background: "#e3e8ee" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${statusColors[item.status]}, ${statusColors[item.status]}99)`,
              }}
              initial={{ width: 0 }}
              animate={inView ? { width: `${item.progress}%` } : { width: 0 }}
              transition={{
                duration: 0.8,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>
          <div className="text-xs text-ink-mute mt-0.5 text-right">
            {item.progress}%
          </div>
        </div>
      ))}
    </div>
  );
}
