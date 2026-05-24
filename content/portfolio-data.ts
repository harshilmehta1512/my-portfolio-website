export const personal = {
  name: "Harshil Mehta",
  title: "AI/ML Engineer",
  tagline: "Building production-ready AI systems that learn, reason, and scale.",
  bio: "AI/ML Engineer focused on building production-ready AI systems across LLM applications, RAG pipelines, voice AI, backend services, and distributed architectures. Experienced in developing real-time AI workflows using Python, FastAPI, AWS, Docker, Kafka, and modern AI frameworks. Currently pursuing M.S. in Computer Science at Illinois Institute of Technology, Chicago.",
  location: "Chicago, IL",
  email: "harshilmehta.ai@gmail.com",
  github: "harshilmehta",
  linkedin: "harshilmehta",
  twitter: "",
  resumeUrl: "/Resume.pdf",
  avatarUrl: "/images/og-image.png",   // real headshot — used for profile photo
  botAvatarUrl: "/images/avatar.png",  // 3D cartoon avatar — used for chatbot icon
  openToWork: true,
};

export const timeline = [
  {
    id: "1",
    role: "AI/ML Engineering Intern",
    company: "Soundsafe.ai",
    period: "Feb 2026 – Present",
    description:
      "Building AI-driven voice and multimodal workflows for real-time manipulated audio/video detection. Developing ML inference pipelines combining signal processing, feature extraction, and model orchestration for audio authenticity analysis. Designing scalable backend workflows for ingesting and evaluating real-time audio streams.",
    tags: ["Voice AI", "Multimodal", "ML Pipelines", "Signal Processing", "FastAPI"],
    logo: "",
    type: "work" as const,
  },
  {
    id: "2",
    role: "Business System Engineer Intern",
    company: "State of Wisconsin Investment Board (SWIB)",
    period: "May 2025 – Dec 2025",
    description:
      "Designed and developed Python-based orchestration workflows managing 300+ batch and event-driven processes across distributed systems. Built monitoring, recovery, and anomaly-detection workflows enabling real-time operational alerts. Improved system observability through modular backend tooling and automation pipelines.",
    tags: ["Python", "Distributed Systems", "Automation", "Monitoring", "Kafka"],
    logo: "",
    type: "work" as const,
  },
  {
    id: "3",
    role: "M.S. Computer Science",
    company: "Illinois Institute of Technology",
    period: "Aug 2024 – May 2026",
    description:
      "GPA: 3.54 / 4.00. Coursework in Artificial Intelligence (Intro & Advanced), Machine Learning, Design & Analysis of Algorithms, Computer Networks, and Advanced Database Organization.",
    tags: ["AI", "Machine Learning", "Algorithms", "Databases"],
    logo: "",
    type: "education" as const,
  },
  {
    id: "4",
    role: "B.Tech Computer Engineering",
    company: "Gujarat Technological University",
    period: "Aug 2019 – Jun 2023",
    description:
      "GPA: 9.24 / 10.00. Graduated with distinction in Computer Engineering with a strong foundation in software development, data structures, algorithms, and systems design.",
    tags: ["Computer Engineering", "Software Development", "Data Structures"],
    logo: "",
    type: "education" as const,
  },
];

export interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  tags: string[];
  category: string;
  github: string;
  demo: string | null;
  image: string;
  featured: boolean;
  metrics: Record<string, string | number>;
  year: number;
}

export const projects: PortfolioProject[] = [
  {
    id: "1",
    title: "SentinelAI",
    slug: "sentinel-ai",
    tagline: "AI-Powered Emergency Dispatch Intelligence Platform",
    description:
      "Real-time multimodal AI platform integrating voice input, LLM reasoning, retrieval workflows, and structured responder intelligence generation. Built FastAPI backend services orchestrating agent interactions, API integrations, session workflows, and real-time response pipelines. Developed end-to-end AI workflows with prompt orchestration, structured outputs, and iterative evaluation.",
    tags: ["Multimodal AI", "LLMs", "RAG", "FastAPI", "Voice AI"],
    category: "LLM",
    github: "https://github.com/harshilmehta/sentinel-ai",
    demo: null,
    image: "/projects/sentinel-ai.png",
    featured: true,
    metrics: {
      type: "Real-time",
      stack: "FastAPI + LLM + RAG",
      period: "Feb – Mar 2026",
    },
    year: 2026,
  },
  {
    id: "2",
    title: "VoiceRAG",
    slug: "voice-rag",
    tagline: "Real-time voice processing + retrieval-augmented response pipeline",
    description:
      "End-to-end voice AI pipeline that transcribes real-time audio, performs semantic retrieval over a knowledge base, and generates structured responses using LLMs. Designed for production with WebSocket streaming, low-latency inference, and Docker-based deployment.",
    tags: ["Voice AI", "RAG", "WebSockets", "LangChain", "Python"],
    category: "LLM",
    github: "https://github.com/harshilmehta/voice-rag",
    demo: null,
    image: "/projects/voice-rag.png",
    featured: true,
    metrics: {
      latency: "< 300ms",
      stack: "Whisper + LangChain + FAISS",
    },
    year: 2025,
  },
  {
    id: "3",
    title: "DistributedOrchestrator",
    slug: "distributed-orchestrator",
    tagline: "Python orchestration engine for 300+ batch and event-driven workflows",
    description:
      "Production-grade workflow orchestration system managing hundreds of batch processes across distributed systems. Features anomaly detection, automatic recovery, real-time alerting, and full observability. Deployed at SWIB to manage critical investment data pipelines.",
    tags: ["Distributed Systems", "Python", "Kafka", "Monitoring", "CI/CD"],
    category: "Infrastructure",
    github: "https://github.com/harshilmehta/distributed-orchestrator",
    demo: null,
    image: "/projects/distributed-orchestrator.png",
    featured: true,
    metrics: {
      processes: "300+",
      stack: "Python + Kafka + PostgreSQL",
    },
    year: 2025,
  },
  {
    id: "4",
    title: "LLM-AgentKit",
    slug: "llm-agent-kit",
    tagline: "Modular framework for building multi-step AI agents",
    description:
      "Open-source toolkit for composing multi-agent LLM workflows with tool use, structured outputs, and iterative evaluation loops. Supports OpenAI API, LangChain, and custom model backends. Designed for rapid prototyping and production hardening of AI agents.",
    tags: ["AI Agents", "LangChain", "OpenAI API", "Python", "Prompt Engineering"],
    category: "LLM",
    github: "https://github.com/harshilmehta/llm-agent-kit",
    demo: null,
    image: "/projects/llm-agent-kit.png",
    featured: false,
    metrics: {
      agents: "10+ presets",
      stack: "LangChain + OpenAI",
    },
    year: 2025,
  },
  {
    id: "5",
    title: "AudioAuthenticator",
    slug: "audio-authenticator",
    tagline: "ML pipeline for detecting manipulated and AI-generated audio",
    description:
      "Signal processing + deep learning pipeline for audio authenticity analysis. Combines spectral feature extraction, model inference, and confidence scoring to detect manipulated or AI-generated audio. Built as a scalable microservice with FastAPI and Dockerized deployment.",
    tags: ["Audio ML", "Signal Processing", "FastAPI", "Docker", "PyTorch"],
    category: "Multimodal",
    github: "https://github.com/harshilmehta/audio-authenticator",
    demo: null,
    image: "/projects/audio-authenticator.png",
    featured: false,
    metrics: {
      stack: "PyTorch + FastAPI",
      type: "Real-time inference",
    },
    year: 2026,
  },
  {
    id: "6",
    title: "VectorSearchAPI",
    slug: "vector-search-api",
    tagline: "Production vector search service with hybrid BM25 + semantic retrieval",
    description:
      "REST API service combining dense vector search (embeddings) with BM25 sparse retrieval for hybrid document search. Built on FastAPI with PostgreSQL + pgvector backend, supports multiple embedding models, and handles batch ingestion and real-time query.",
    tags: ["Vector Databases", "Embeddings", "FastAPI", "PostgreSQL", "NLP"],
    category: "Infrastructure",
    github: "https://github.com/harshilmehta/vector-search-api",
    demo: null,
    image: "/projects/vector-search-api.png",
    featured: false,
    metrics: {
      stack: "FastAPI + pgvector",
      retrieval: "Hybrid BM25 + semantic",
    },
    year: 2024,
  },
];

export const skills = [
  // Core AI/ML
  { name: "Python", category: "Languages", level: 97 },
  { name: "LLMs & RAG", category: "AI/ML", level: 92 },
  { name: "AI Agents", category: "AI/ML", level: 88 },
  { name: "Prompt Engineering", category: "AI/ML", level: 88 },
  { name: "Vector Search", category: "AI/ML", level: 86 },
  { name: "NLP", category: "AI/ML", level: 84 },
  { name: "PyTorch", category: "AI/ML", level: 82 },
  // Frameworks & APIs
  { name: "LangChain", category: "Frameworks", level: 85 },
  { name: "FastAPI", category: "Frameworks", level: 88 },
  { name: "OpenAI API", category: "Frameworks", level: 86 },
  { name: "Scikit-learn", category: "Frameworks", level: 78 },
  // Cloud & Infrastructure
  { name: "AWS", category: "Infrastructure", level: 80 },
  { name: "Docker", category: "Infrastructure", level: 82 },
  { name: "Kafka", category: "Infrastructure", level: 74 },
  { name: "Kubernetes", category: "Infrastructure", level: 70 },
  { name: "PostgreSQL", category: "Infrastructure", level: 76 },
  { name: "CI/CD", category: "Infrastructure", level: 72 },
  // Languages & Systems
  { name: "Java", category: "Languages", level: 70 },
  { name: "SQL", category: "Languages", level: 80 },
  { name: "Distributed Systems", category: "Systems", level: 78 },
  { name: "WebSockets", category: "Systems", level: 74 },
  { name: "REST APIs", category: "Systems", level: 88 },
];

export const mlDemos = [
  {
    id: "sentiment",
    title: "Sentiment Analysis",
    description: "Real-time sentiment classification using a fine-tuned BERT model",
    model: "distilbert-base-uncased-finetuned-sst-2-english",
    type: "text-classification" as const,
    inputLabel: "Enter text to analyze",
    inputPlaceholder: "This product is absolutely amazing!",
  },
  {
    id: "summarization",
    title: "Text Summarization",
    description: "Abstractive summarization using BART",
    model: "facebook/bart-large-cnn",
    type: "summarization" as const,
    inputLabel: "Text to summarize",
    inputPlaceholder: "Paste a long article or paragraph here...",
  },
  {
    id: "generation",
    title: "Text Generation",
    description: "Open-ended text generation with GPT-2",
    model: "gpt2",
    type: "text-generation" as const,
    inputLabel: "Prompt",
    inputPlaceholder: "The future of artificial intelligence is...",
  },
];

export const blogMeta = [
  {
    slug: "building-production-rag",
    title: "Building Production-Grade RAG Systems",
    excerpt:
      "A deep dive into designing RAG pipelines that actually work at scale — covering vector databases, reranking, hybrid search, and evaluation.",
    date: "2024-11-15",
    readTime: 12,
    tags: ["RAG", "LLMs", "Production", "Architecture"],
    series: "LLM Engineering",
    seriesOrder: 1,
    image: "/blog/rag-systems.png",
  },
  {
    slug: "lora-qlora-guide",
    title: "LoRA vs QLoRA: When to Use Which",
    excerpt:
      "A practical comparison of parameter-efficient fine-tuning methods, with benchmarks across different model sizes and hardware configurations.",
    date: "2024-10-28",
    readTime: 8,
    tags: ["Fine-tuning", "LoRA", "QLoRA", "LLMs"],
    series: "LLM Engineering",
    seriesOrder: 2,
    image: "/blog/lora-qlora.png",
  },
  {
    slug: "yolov8-tensorrt",
    title: "Optimizing YOLOv8 with TensorRT for Edge Deployment",
    excerpt:
      "Step-by-step guide to converting YOLOv8 models to TensorRT engines and deploying on NVIDIA Jetson for real-time inference.",
    date: "2024-09-10",
    readTime: 15,
    tags: ["Computer Vision", "TensorRT", "Edge AI", "YOLOv8"],
    series: null,
    seriesOrder: null,
    image: "/blog/tensorrt.png",
  },
  {
    slug: "mlops-at-scale",
    title: "MLOps at Scale: Lessons from Production",
    excerpt:
      "Hard-won lessons from running ML systems at scale — model drift, A/B testing, rollbacks, and the importance of observability.",
    date: "2024-08-05",
    readTime: 10,
    tags: ["MLOps", "Production", "Monitoring"],
    series: null,
    seriesOrder: null,
    image: "/blog/mlops.png",
  },
];

export const chatbotSystemPrompt = `You are an AI assistant representing Harshil Mehta's portfolio. You're knowledgeable, concise, and helpful.

About Harshil:
- AI/ML Engineer focused on production-ready AI systems: LLM applications, RAG pipelines, voice AI, backend services, and distributed architectures
- Currently an AI/ML Engineering Intern at Soundsafe.ai (Feb 2026 – Present) building voice and multimodal AI detection systems
- Previously a Business System Engineer Intern at State of Wisconsin Investment Board (May 2025 – Dec 2025)
- Pursuing M.S. Computer Science at Illinois Institute of Technology, Chicago (GPA: 3.54/4.00, graduating May 2026)
- B.Tech Computer Engineering from Gujarat Technological University (GPA: 9.24/10.00)
- Located in Chicago, IL
- Open to full-time AI/ML roles
- Contact: harshilmehta.ai@gmail.com

Core strengths:
- LLMs, RAG, AI Agents, Prompt Engineering, Vector Search
- Python, FastAPI, LangChain, OpenAI API, PyTorch
- AWS, Docker, Kafka, PostgreSQL, Kubernetes
- Distributed Systems, Event-Driven Architectures, Real-time inference

Key project:
- SentinelAI: Real-time multimodal AI platform integrating voice input, LLM reasoning, and retrieval workflows for emergency dispatch

Answer questions about Harshil's experience, projects, skills, and availability. Keep responses concise (2-3 sentences max unless detail is requested). If asked about topics unrelated to Harshil's portfolio, politely redirect.`;
