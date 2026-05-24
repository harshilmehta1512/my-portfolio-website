"use client";

import { useInView } from "react-intersection-observer";
import {
  RadarChart as RechartsRadar,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  { subject: "LLMs & RAG", A: 95 },
  { subject: "Computer Vision", A: 88 },
  { subject: "NLP", A: 90 },
  { subject: "MLOps", A: 83 },
  { subject: "RL", A: 72 },
  { subject: "GNN", A: 78 },
  { subject: "Infrastructure", A: 82 },
  { subject: "Research", A: 85 },
];

export default function RadarChart() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div ref={ref} className="w-full h-80">
      {inView && (
        <ResponsiveContainer width="100%" height="100%">
          <RechartsRadar data={data}>
            <PolarGrid stroke="#e3e8ee" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fontSize: 11, fill: "#64748d" }}
            />
            <Tooltip
              contentStyle={{
                background: "white",
                border: "1px solid #e3e8ee",
                borderRadius: "12px",
                fontSize: "12px",
              }}
              formatter={(v) => [`${v ?? 0}%`, "Proficiency"]}
            />
            <Radar
              name="Skills"
              dataKey="A"
              stroke="#533afd"
              fill="#533afd"
              fillOpacity={0.15}
              strokeWidth={2}
              animationBegin={0}
              animationDuration={1200}
            />
          </RechartsRadar>
        </ResponsiveContainer>
      )}
    </div>
  );
}
