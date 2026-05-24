"use client";

import { useState } from "react";
import { Loader2, Send, AlertCircle } from "lucide-react";

interface DemoConfig {
  id: string;
  title: string;
  description: string;
  model: string;
  type: "text-classification" | "summarization" | "text-generation";
  inputLabel: string;
  inputPlaceholder: string;
}

interface MLDemoProps {
  demos: DemoConfig[];
}

export default function MLDemo({ demos }: MLDemoProps) {
  const [activeDemo, setActiveDemo] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const demo = demos[activeDemo];

  const handleRun = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch(`/api/demos/${demo.type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input, model: demo.model }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Inference failed");
      }

      const data = await res.json();
      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border overflow-hidden" style={{ borderColor: "#e3e8ee" }}>
      {/* Demo tabs */}
      <div
        className="flex border-b overflow-x-auto"
        style={{ borderColor: "#e3e8ee", background: "#f6f9fc" }}
      >
        {demos.map((d, i) => (
          <button
            key={d.id}
            onClick={() => {
              setActiveDemo(i);
              setResult(null);
              setError(null);
              setInput("");
            }}
            className="px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2"
            style={{
              borderColor: activeDemo === i ? "#533afd" : "transparent",
              color: activeDemo === i ? "#533afd" : "#64748d",
              background: "transparent",
            }}
          >
            {d.title}
          </button>
        ))}
      </div>

      <div className="p-6">
        <p className="text-sm text-ink-mute mb-4">{demo.description}</p>

        <label className="block text-sm font-medium text-ink mb-1.5">
          {demo.inputLabel}
        </label>
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={demo.inputPlaceholder}
            rows={3}
            className="flex-1 px-3 py-2 rounded-xl text-sm resize-none border focus:outline-none focus:border-primary transition-colors"
            style={{
              borderColor: "#e3e8ee",
              color: "#0d253d",
              background: "white",
            }}
            onFocus={(e) =>
              (e.currentTarget.style.borderColor = "#533afd")
            }
            onBlur={(e) =>
              (e.currentTarget.style.borderColor = "#e3e8ee")
            }
          />
        </div>

        <button
          onClick={handleRun}
          disabled={loading || !input.trim()}
          className="mt-3 flex items-center gap-2 px-4 py-2 rounded-pill text-sm font-medium text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ background: "#533afd" }}
        >
          {loading ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Send size={14} />
          )}
          {loading ? "Running..." : "Run Inference"}
        </button>

        {/* Result */}
        {result && (
          <div
            className="mt-4 p-4 rounded-xl border"
            style={{ background: "#f6f9fc", borderColor: "#e3e8ee" }}
          >
            <div className="text-xs font-medium text-ink-mute mb-2 uppercase tracking-wider">
              Result
            </div>
            <p className="text-sm text-ink">{result}</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            className="mt-4 p-4 rounded-xl border flex items-start gap-2"
            style={{
              background: "rgba(234,34,97,0.05)",
              borderColor: "rgba(234,34,97,0.2)",
            }}
          >
            <AlertCircle size={16} className="text-ruby mt-0.5 flex-shrink-0" />
            <p className="text-sm text-ruby">{error}</p>
          </div>
        )}

        {/* Model info */}
        <div className="mt-4 text-xs text-ink-mute">
          Model:{" "}
          <code
            className="px-1.5 py-0.5 rounded text-xs"
            style={{ background: "#e3e8ee" }}
          >
            {demo.model}
          </code>
        </div>
      </div>
    </div>
  );
}
