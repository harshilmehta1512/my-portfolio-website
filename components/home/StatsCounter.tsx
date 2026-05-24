"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";

const stats = [
  { label: "AI Systems Built", value: 6, suffix: "+", display: null },
  { label: "Batch Workflows Managed", value: 300, suffix: "+", display: null },
  { label: "Technologies", value: 22, suffix: "+", display: null },
  { label: "Industry Experience", value: 12, suffix: " mo", display: null },
  // GPA values stored ×100 so the counter animates smoothly;
  // display fn divides back and formats to 2 decimal places.
  { label: "MS GPA / 4.0", value: 354, suffix: "", display: (n: number) => (n / 100).toFixed(2) },
  { label: "BTech GPA / 10", value: 924, suffix: "", display: (n: number) => (n / 100).toFixed(2) },
];

function Counter({
  target,
  suffix,
  started,
  display,
}: {
  target: number;
  suffix: string;
  started: boolean;
  display: ((n: number) => string) | null;
}) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!started) return;
    const duration = 1500;
    startTimeRef.current = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [started, target]);

  return (
    <span className="tnum">
      {display ? display(count) : count}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section
      ref={ref}
      className="py-16 border-y"
      style={{ borderColor: "#e3e8ee", background: "#f6f9fc" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-3xl font-semibold mb-1"
                style={{ color: "#533afd" }}
              >
                <Counter
                  target={stat.value}
                  suffix={stat.suffix}
                  started={inView}
                  display={stat.display}
                />
              </div>
              <div className="text-xs text-ink-mute">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
