import { personal, projects, skills } from "./portfolio-data";

export interface QAItem {
  keywords: string[];
  answer: () => string;
}

export const qaList: QAItem[] = [
  {
    keywords: [
      "open to work",
      "available",
      "hiring",
      "hire",
      "looking for job",
      "seeking",
      "opportunity",
      "job",
      "role",
      "position",
    ],
    answer: () =>
      `Yes! ${personal.name} is currently open to full-time AI/ML roles. Reach out at ${personal.email} or use the Contact page.`,
  },
  {
    keywords: [
      "location",
      "based",
      "where",
      "city",
      "country",
      "relocate",
      "remote",
      "live",
    ],
    answer: () =>
      `${personal.name} is based in ${personal.location}. Open to remote and willing to discuss relocation.`,
  },
  {
    keywords: ["email", "contact", "reach", "message", "talk", "get in touch"],
    answer: () =>
      `Best way to reach out: ${personal.email}. There's also a contact form on the Contact page.`,
  },
  {
    keywords: [
      "skills",
      "strong",
      "expertise",
      "specialise",
      "specialize",
      "best at",
      "good at",
      "tech stack",
      "technologies",
    ],
    answer: () => {
      const top = [...skills]
        .sort((a, b) => b.level - a.level)
        .slice(0, 5)
        .map((s) => s.name)
        .join(", ");
      return `Top skills: ${top}. The Skills Lab page has an interactive full breakdown.`;
    },
  },
  {
    keywords: [
      "project",
      "work",
      "built",
      "made",
      "created",
      "portfolio",
      "what have you built",
      "show me",
    ],
    answer: () => {
      const featured = projects
        .filter((p) => p.featured)
        .slice(0, 2)
        .map((p) => `[[PROJECT:${p.slug}]]`)
        .join(" and ");
      return `Standout projects: ${featured}. See the Projects page for the full list with live demos.`;
    },
  },
  {
    keywords: ["resume", "cv", "download", "pdf"],
    answer: () =>
      `Download the resume from the Contact page or directly at /resume.pdf.`,
  },
  {
    keywords: [
      "github",
      "code",
      "open source",
      "repository",
      "repo",
      "source code",
    ],
    answer: () =>
      `GitHub: https://github.com/${personal.github}. Most projects are fully open source.`,
  },
  {
    keywords: ["linkedin", "professional network", "connect"],
    answer: () =>
      `LinkedIn: https://linkedin.com/in/${personal.linkedin}`,
  },
  {
    keywords: [
      "paper",
      "publication",
      "research",
      "published",
      "arxiv",
      "academic",
    ],
    answer: () =>
      `Publications are listed under the Research filter on the Projects page. Check the timeline on the Home page for academic milestones.`,
  },
  {
    keywords: [
      "experience",
      "years",
      "background",
      "career",
      "history",
      "work history",
      "past",
    ],
    answer: () =>
      `${personal.name} has several years in AI/ML — from research internships to production systems at scale. The Home page has a full career timeline.`,
  },
  {
    keywords: [
      "education",
      "degree",
      "university",
      "college",
      "studied",
      "school",
      "major",
    ],
    answer: () =>
      `Education details are on the Home page timeline and in the resume.`,
  },
  {
    keywords: [
      "blog",
      "writing",
      "article",
      "post",
      "read",
      "thoughts",
      "essays",
    ],
    answer: () =>
      `The Blog page has technical deep-dives on AI/ML topics — RAG systems, fine-tuning, MLOps, and more — updated regularly.`,
  },
  {
    keywords: [
      "demo",
      "try",
      "playground",
      "interactive",
      "run",
      "live",
      "test",
      "play",
    ],
    answer: () =>
      `The Skills Lab has live interactive AI demos you can run directly in the browser — no setup needed.`,
  },
  {
    keywords: [
      "hello",
      "hi",
      "hey",
      "who are you",
      "what can you do",
      "help",
      "intro",
    ],
    answer: () =>
      `Hi! I'm a portfolio assistant for ${personal.name}. Ask me about skills, projects, experience, or availability — anything you'd want to know before reaching out.`,
  },
  {
    keywords: ["llm", "large language model", "gpt", "claude", "chatgpt", "ai model"],
    answer: () =>
      `${personal.name} specialises in LLMs — including RAG systems, fine-tuning with LoRA/QLoRA, and building production inference pipelines. Check out [[PROJECT:neural-rag]] and [[PROJECT:fine-llm]] for examples.`,
  },
  {
    keywords: ["mlops", "deployment", "production", "infrastructure", "kubernetes", "docker"],
    answer: () =>
      `Strong MLOps background: Kubernetes, Docker, AWS, experiment tracking, model monitoring, and A/B testing at scale. See [[PROJECT:mlops-kit]] for an open-source toolkit.`,
  },
  {
    keywords: ["computer vision", "cv", "vision", "detection", "yolo", "image"],
    answer: () =>
      `Computer vision work includes real-time object detection at 60 FPS with TensorRT optimization. See [[PROJECT:vision-flow]] for a production example.`,
  },
  {
    keywords: ["pytorch", "tensorflow", "jax", "framework", "deep learning"],
    answer: () =>
      `Primary framework is PyTorch (level 95). Also proficient in TensorFlow and JAX. HuggingFace Transformers is used heavily for LLM work.`,
  },
  {
    keywords: ["salary", "compensation", "rate", "pay", "money"],
    answer: () =>
      `Compensation details are best discussed directly. Reach out at ${personal.email} to start a conversation.`,
  },
  {
    keywords: ["twitter", "x", "social media", "follow"],
    answer: () =>
      personal.twitter
        ? `Follow on X/Twitter: https://twitter.com/${personal.twitter}`
        : `Not very active on social media — LinkedIn and GitHub are the best places to connect.`,
  },
];
