"use client";

import { motion } from "framer-motion";

const tickerItems = [
  "Python",
  "LLMs & RAG",
  "AI Agents",
  "LangChain",
  "FastAPI",
  "Vector Search",
  "Prompt Engineering",
  "OpenAI API",
  "PyTorch",
  "AWS",
  "Docker",
  "Kafka",
  "PostgreSQL",
  "Kubernetes",
  "Embeddings",
  "WebSockets",
  "Distributed Systems",
  "Event-Driven Architecture",
  "Voice AI",
  "NLP",
  "CI/CD",
  "Real-time Inference",
];

export default function LiveTicker() {
  // Triple the list so there's always content visible during the loop reset
  const items = [...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div
      className="overflow-hidden border-y py-3 select-none"
      style={{ borderColor: "#e3e8ee", background: "#f6f9fc" }}
    >
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: ["0%", "-33.333%"] }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className="text-sm font-medium flex items-center gap-2 shrink-0"
            style={{ color: "#64748d" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ background: "#533afd" }}
            />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
