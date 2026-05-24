import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ClientSplashWrapper from "@/components/loading/ClientSplashWrapper";
import ChatWidget from "@/components/chatbot/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Harshil Mehta | AI/ML Engineer",
    template: "%s | Harshil Mehta",
  },
  description:
    "AI/ML Engineer specializing in LLMs, RAG systems, Computer Vision, and MLOps. Building intelligent systems that learn, reason, and create.",
  keywords: [
    "AI Engineer",
    "ML Engineer",
    "LLM",
    "RAG",
    "PyTorch",
    "Machine Learning",
    "Deep Learning",
    "HuggingFace",
    "MLOps",
  ],
  authors: [{ name: "Harshil Mehta", url: "https://harshilmehta.dev" }],
  creator: "Harshil Mehta",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://harshilmehta.dev",
    siteName: "Harshil Mehta",
    title: "Harshil Mehta | AI/ML Engineer",
    description:
      "AI/ML Engineer building production-ready LLM applications, RAG pipelines, voice AI, and distributed systems.",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@harshilmehta",
    title: "Harshil Mehta | AI/ML Engineer",
    description:
      "AI/ML Engineer specializing in LLMs, RAG systems, Computer Vision, and MLOps.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body
        className="font-sans antialiased"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontFeatureSettings: '"ss01"',
        }}
      >
        <CustomCursor />
        <ScrollProgress />
        <ClientSplashWrapper />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
