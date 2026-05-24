import Fuse from "fuse.js";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { qaList, QAItem } from "@/content/chatbot-qa";
import { personal, projects, skills } from "@/content/portfolio-data";

// ── Matching ────────────────────────────────────────────────────────────────

/**
 * Primary: check if any keyword is contained in (or contains) the message.
 * Returns the QA item whose longest keyword matched — specificity wins.
 */
function containmentMatch(message: string): QAItem | null {
  const lower = message.toLowerCase();
  let best: { qa: QAItem; score: number } | null = null;

  for (const qa of qaList) {
    for (const kw of qa.keywords) {
      const kwLower = kw.toLowerCase();
      if (lower.includes(kwLower) || kwLower.includes(lower)) {
        const score = kw.length;
        if (!best || score > best.score) {
          best = { qa, score };
        }
      }
    }
  }

  return best?.qa ?? null;
}

/**
 * Secondary: fuse.js fuzzy match on the flattened keyword list.
 * Each entry is { keyword, qaIndex } so we can look up the answer.
 */
const FUSE_THRESHOLD = 0.38;

const flatIndex = qaList.flatMap((item, idx) =>
  item.keywords.map((keyword) => ({ keyword, idx }))
);

const fuse = new Fuse(flatIndex, {
  keys: ["keyword"],
  threshold: FUSE_THRESHOLD,
  includeScore: true,
  ignoreLocation: true,
  minMatchCharLength: 3,
});

function fuzzyMatch(message: string): QAItem | null {
  const results = fuse.search(message);
  if (
    results.length > 0 &&
    results[0].score !== undefined &&
    results[0].score < FUSE_THRESHOLD
  ) {
    return qaList[results[0].item.idx];
  }
  return null;
}

// ── Gemini context (built once at module load) ──────────────────────────────

const portfolioContext = `
Name: ${personal.name}
Location: ${personal.location}
Email: ${personal.email}
Availability: Currently open to full-time AI/ML roles
Skills (top): ${[...skills].sort((a, b) => b.level - a.level).slice(0, 8).map((s) => s.name).join(", ")}
Projects: ${projects.map((p) => `${p.title}: ${p.description}`).join(" | ")}
GitHub: https://github.com/${personal.github}
LinkedIn: https://linkedin.com/in/${personal.linkedin}
`.trim();

// ── Route handler ───────────────────────────────────────────────────────────

export async function POST(req: Request) {
  const { message } = (await req.json()) as { message: string };

  if (!message || typeof message !== "string") {
    return Response.json({ error: "message is required" }, { status: 400 });
  }

  // Step 1: containment match (instant, no AI needed)
  const containment = containmentMatch(message);
  if (containment) {
    return Response.json({ answer: containment.answer(), source: "local" });
  }

  // Step 2: fuzzy match via fuse.js
  const fuzzy = fuzzyMatch(message);
  if (fuzzy) {
    return Response.json({ answer: fuzzy.answer(), source: "local" });
  }

  // Step 3: Gemini free-tier fallback
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json({
      answer: `I'm not sure about that one. Reach out directly at ${personal.email} for anything specific.`,
      source: "fallback",
    });
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const result = await model.generateContent(
      `You are a portfolio assistant for ${personal.name}, an AI/ML Engineer.
Answer using ONLY the facts below. Be concise (2–3 sentences max).
When mentioning a project by name, wrap it as [[PROJECT:project-slug]] using the exact slug.
If something is not covered by the facts, say you are not sure and suggest emailing ${personal.email}.

FACTS:
${portfolioContext}

PROJECT SLUGS: ${projects.map((p) => `"${p.title}" → ${p.slug}`).join(", ")}

Question: ${message}`
    );

    return Response.json({ answer: result.response.text(), source: "gemini" });
  } catch (err) {
    console.error("Gemini API error:", err);
    return Response.json({
      answer: `I'm not sure about that. Reach out directly at ${personal.email} for anything specific.`,
      source: "fallback",
    });
  }
}
