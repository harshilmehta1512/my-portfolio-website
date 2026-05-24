/**
 * Build script: extracts text from public/Resume.pdf using pdfjs-dist
 * and updates targeted fields in content/portfolio-data.ts.
 *
 * Run: npx tsx scripts/parse-resume.ts
 */

import * as fs from "fs";
import * as path from "path";

const PDF_PATH = path.resolve(__dirname, "../public/Resume.pdf");
const DATA_PATH = path.resolve(__dirname, "../content/portfolio-data.ts");

async function extractText(): Promise<string> {
  // pdfjs-dist v5 ships ES modules; use the legacy CJS build for Node scripts
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pdfjsLib = require("pdfjs-dist/legacy/build/pdf.cjs") as typeof import("pdfjs-dist");
  // Disable the web worker — not available in Node
  pdfjsLib.GlobalWorkerOptions.workerSrc = "";

  const data = new Uint8Array(fs.readFileSync(PDF_PATH));
  const doc = await pdfjsLib.getDocument({ data } as Parameters<typeof pdfjsLib.getDocument>[0]).promise;

  let text = "";
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const lineText = content.items
      .map((item) => ("str" in item ? item.str : ""))
      .join(" ");
    text += lineText + "\n";
  }
  return text;
}

// ── Field extractors ────────────────────────────────────────────────────────

function extractEmail(text: string): string | null {
  const m = text.match(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i);
  return m ? m[0] : null;
}

function extractGitHub(text: string): string | null {
  const m = text.match(/github\.com\/([A-Za-z0-9_-]+)/i);
  return m ? `https://github.com/${m[1]}` : null;
}

function extractLinkedIn(text: string): string | null {
  const m = text.match(/linkedin\.com\/in\/([A-Za-z0-9_-]+)/i);
  return m ? `https://linkedin.com/in/${m[1]}` : null;
}

function extractLocation(text: string): string | null {
  // Common patterns: "City, State" or "City, Country"
  const m = text.match(
    /\b([A-Z][a-z]+(?: [A-Z][a-z]+)*),\s*([A-Z]{2}|[A-Z][a-z]+(?:\s[A-Z][a-z]+)*)\b/
  );
  return m ? m[0] : null;
}

function extractName(text: string): string | null {
  // Heuristic: first non-empty line that looks like a proper name (2-4 words, title-cased)
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  for (const line of lines.slice(0, 5)) {
    if (/^[A-Z][a-z]+(?: [A-Z][a-z]+){1,3}$/.test(line)) {
      return line;
    }
  }
  return null;
}

// ── Update portfolio-data.ts ────────────────────────────────────────────────

function patchFile(source: string, field: string, value: string): string {
  // Matches: field: "anything", or field: 'anything'
  const re = new RegExp(`(${field}:\\s*)(['"])([^'"]*)(\\2)`, "m");
  if (re.test(source)) {
    return source.replace(re, `$1$2${value}$4`);
  }
  return source; // field not found — leave as-is
}

async function main() {
  if (!fs.existsSync(PDF_PATH)) {
    console.error(`❌  Resume not found at ${PDF_PATH}`);
    process.exit(1);
  }

  console.log("📄  Parsing resume PDF…");
  let text: string;
  try {
    text = await extractText();
  } catch (err) {
    console.error("❌  PDF extraction failed:", err);
    process.exit(1);
  }

  const parsed = {
    name: extractName(text),
    email: extractEmail(text),
    github: extractGitHub(text),
    linkedin: extractLinkedIn(text),
    location: extractLocation(text),
  };

  console.log("\n📋  Extracted fields:");
  for (const [k, v] of Object.entries(parsed)) {
    console.log(`  ${k}: ${v ?? "// TODO: fill in"}`);
  }

  let source = fs.readFileSync(DATA_PATH, "utf8");
  let patchCount = 0;

  if (parsed.name) {
    source = patchFile(source, "name", parsed.name);
    patchCount++;
  }
  if (parsed.email) {
    source = patchFile(source, "email", parsed.email);
    patchCount++;
  }
  if (parsed.github) {
    source = patchFile(source, "github", parsed.github);
    patchCount++;
  }
  if (parsed.linkedin) {
    source = patchFile(source, "linkedin", parsed.linkedin);
    patchCount++;
  }
  if (parsed.location) {
    source = patchFile(source, "location", parsed.location);
    patchCount++;
  }

  fs.writeFileSync(DATA_PATH, source, "utf8");
  console.log(`\n✅  Patched ${patchCount} field(s) in portfolio-data.ts`);

  const missing = Object.entries(parsed)
    .filter(([, v]) => v === null)
    .map(([k]) => k);
  if (missing.length > 0) {
    console.log(
      `\n⚠️   Could not confidently parse: ${missing.join(", ")}.\n   Fill these in manually in content/portfolio-data.ts`
    );
  }
}

main();
