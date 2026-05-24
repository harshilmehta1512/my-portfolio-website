"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SplashScreenProps {
  onComplete: () => void;
}

const bootLines = [
  "Initializing neural runtime...",
  "Loading model weights.......... OK",
  "Connecting to inference API... OK",
  "Calibrating attention heads.... OK",
  "Mounting portfolio assets...... OK",
];

const metrics = [
  { label: "Models Deployed", value: "12+" },
  { label: "GitHub Stars", value: "4.5K+" },
  { label: "Inference req/day", value: "10M+" },
  { label: "YoE", value: "4+" },
];

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState(0);
  const [bootIndex, setBootIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [metricValues, setMetricValues] = useState([0, 0, 0, 0]);
  const svgRef = useRef<SVGSVGElement>(null);

  // Phase timeline
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    // Phase 1: Terminal boot (0–2000ms)
    setPhase(1);

    // Boot lines stagger at 300ms each so they're comfortably readable
    bootLines.forEach((_, i) => {
      timers.push(setTimeout(() => setBootIndex(i + 1), i * 300 + 120));
    });

    // Progress bar fills over 1800ms
    const progressInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return p + 2;
      });
    }, 36);

    // Phase 2: Neural net draw (2000ms–3400ms)
    timers.push(setTimeout(() => setPhase(2), 2000));

    // Phase 3: Identity reveal (3400ms–5000ms)
    timers.push(setTimeout(() => setPhase(3), 3400));

    // Phase 4: Metrics (5000ms–6200ms)
    timers.push(
      setTimeout(() => {
        setPhase(4);
        const targets = [12, 4500, 10000000, 4];
        const duration = 600;
        const steps = 30;
        for (let i = 0; i < targets.length; i++) {
          let step = 0;
          const interval = setInterval(() => {
            step++;
            const fraction = step / steps;
            setMetricValues((prev) => {
              const next = [...prev];
              next[i] = Math.round(targets[i] * fraction);
              return next;
            });
            if (step >= steps) clearInterval(interval);
          }, duration / steps);
        }
      }, 5000)
    );

    // Phase 5: Exit (6400ms)
    timers.push(
      setTimeout(() => {
        setExiting(true);
        setTimeout(onComplete, 400);
      }, 6400)
    );

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  // Neural net SVG nodes
  const nodes = Array.from({ length: 16 }, (_, i) => ({
    cx: 60 + (i % 4) * 80,
    cy: 40 + Math.floor(i / 4) * 60,
    r: 4,
  }));

  const formatMetric = (index: number, val: number) => {
    if (index === 2) return `${(val / 1000000).toFixed(0)}M+`;
    if (index === 1) return `${(val / 1000).toFixed(1)}K+`;
    return `${val}+`;
  };

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ background: "#0d253d" }}
        >
          <div className="w-full max-w-md px-6">
            {/* Phase 1: Terminal */}
            <AnimatePresence>
              {phase === 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className="rounded-lg p-4 font-mono text-xs space-y-1.5"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    <div className="text-emerald-400 mb-3 text-xs opacity-60">
                      ~/portfolio $ boot --neural-runtime
                    </div>
                    {bootLines.slice(0, bootIndex).map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-white/70"
                      >
                        <span className="text-primary-bg-subdued-hover">[{String(i + 1).padStart(2, "0")}]</span>{" "}
                        {line.includes("OK") ? (
                          <>
                            {line.replace("OK", "")}
                            <span className="text-emerald-400">OK</span>
                          </>
                        ) : (
                          line
                        )}
                      </motion.div>
                    ))}
                    {bootIndex >= bootLines.length && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-3"
                      >
                        <div className="flex justify-between text-white/40 text-xs mb-1">
                          <span>Loading assets</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="h-1 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
                          <motion.div
                            className="h-full rounded-full"
                            style={{
                              width: `${progress}%`,
                              background: "linear-gradient(90deg, #533afd, #f96bee)",
                            }}
                            transition={{ duration: 0.05 }}
                          />
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Phase 2: Neural network */}
            <AnimatePresence>
              {phase === 2 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="flex justify-center"
                >
                  <svg
                    ref={svgRef}
                    width="360"
                    height="220"
                    viewBox="0 0 360 220"
                  >
                    {/* Connections */}
                    {nodes.map((n, i) =>
                      nodes.slice(i + 1).map((m, j) => {
                        const dist = Math.hypot(n.cx - m.cx, n.cy - m.cy);
                        if (dist > 100) return null;
                        const totalLen = 200;
                        return (
                          <motion.line
                            key={`${i}-${j}`}
                            x1={n.cx} y1={n.cy}
                            x2={m.cx} y2={m.cy}
                            stroke="rgba(83,58,253,0.4)"
                            strokeWidth="0.8"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{
                              duration: 0.5,
                              delay: i * 0.02 + j * 0.01,
                            }}
                            strokeDasharray={totalLen}
                            strokeDashoffset={totalLen}
                          />
                        );
                      })
                    )}
                    {/* Nodes */}
                    {nodes.map((n, i) => (
                      <motion.circle
                        key={i}
                        cx={n.cx}
                        cy={n.cy}
                        r={n.r}
                        fill="#533afd"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.04, duration: 0.3 }}
                      />
                    ))}
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Phase 3: Identity */}
            <AnimatePresence>
              {phase === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center py-8"
                >
                  <motion.h1
                    className="text-5xl font-light text-white tracking-tight"
                    style={{ letterSpacing: "-1.4px" }}
                    initial={{ opacity: 0, letterSpacing: "0px" }}
                    animate={{ opacity: 1, letterSpacing: "-1.4px" }}
                    transition={{ duration: 0.6 }}
                  >
                    Harshil Mehta
                  </motion.h1>
                  <motion.p
                    className="text-primary-bg-subdued-hover mt-2 text-sm tracking-widest uppercase"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    AI / ML Engineer
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Phase 4: Metrics */}
            <AnimatePresence>
              {phase === 4 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-center mb-6">
                    <h1
                      className="text-4xl font-light text-white"
                      style={{ letterSpacing: "-1.2px" }}
                    >
                      Harshil Mehta
                    </h1>
                    <p className="text-white/50 text-xs mt-1 tracking-widest uppercase">
                      AI / ML Engineer
                    </p>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {metrics.map((m, i) => (
                      <motion.div
                        key={m.label}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="text-center p-3 rounded-lg"
                        style={{ background: "rgba(83,58,253,0.15)", border: "1px solid rgba(83,58,253,0.2)" }}
                      >
                        <div className="text-lg font-semibold text-white tnum">
                          {formatMetric(i, metricValues[i])}
                        </div>
                        <div className="text-xs text-white/40 mt-0.5 leading-tight">
                          {m.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
