import { NextRequest, NextResponse } from "next/server";

// Simple in-memory rate limiting
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 10; // requests per minute
const WINDOW_MS = 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (record.count >= RATE_LIMIT) {
    return false;
  }

  record.count++;
  return true;
}

type Props = {
  params: Promise<{ type: string }>;
};

export async function POST(req: NextRequest, { params }: Props) {
  const { type } = await params;

  // Rate limiting
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0] ??
    req.headers.get("x-real-ip") ??
    "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait a moment." },
      { status: 429 }
    );
  }

  const body = await req.json();
  const { input, model } = body;

  if (!input || !model) {
    return NextResponse.json(
      { error: "input and model are required" },
      { status: 400 }
    );
  }

  const hfToken = process.env.HUGGINGFACE_TOKEN;
  if (!hfToken) {
    return NextResponse.json(
      { error: "HuggingFace token not configured" },
      { status: 503 }
    );
  }

  try {
    const apiUrl = `https://api-inference.huggingface.co/models/${model}`;

    const payload =
      type === "text-generation"
        ? { inputs: input, parameters: { max_new_tokens: 100, temperature: 0.7 } }
        : type === "summarization"
        ? { inputs: input, parameters: { max_length: 150, min_length: 40 } }
        : { inputs: input };

    const hfRes = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${hfToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!hfRes.ok) {
      const errData = await hfRes.json().catch(() => ({}));
      if (hfRes.status === 503) {
        return NextResponse.json(
          { error: "Model is loading. Please try again in a moment." },
          { status: 503 }
        );
      }
      throw new Error(errData.error ?? `HuggingFace error: ${hfRes.status}`);
    }

    const data = await hfRes.json();

    let result = "";
    if (type === "text-classification") {
      // Returns array of [{label, score}]
      const best = Array.isArray(data[0])
        ? data[0][0]
        : Array.isArray(data)
        ? data[0]
        : data;
      const label = best?.label ?? "Unknown";
      const score = best?.score ? `${(best.score * 100).toFixed(1)}%` : "";
      result = `${label}${score ? ` (${score} confidence)` : ""}`;
    } else if (type === "summarization") {
      result = Array.isArray(data)
        ? data[0]?.summary_text ?? ""
        : data?.summary_text ?? "";
    } else if (type === "text-generation") {
      result = Array.isArray(data)
        ? (data[0]?.generated_text ?? "").replace(input, "").trim()
        : (data?.generated_text ?? "").replace(input, "").trim();
    }

    return NextResponse.json({ result });
  } catch (err) {
    console.error("Demo API error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Inference failed" },
      { status: 500 }
    );
  }
}
