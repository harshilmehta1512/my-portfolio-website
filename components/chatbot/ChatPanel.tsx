"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";
import Image from "next/image";
import SuggestedQuestions from "./SuggestedQuestions";
import { useRouter } from "next/navigation";

interface Message {
  role: "user" | "assistant";
  content: string;
  typing?: boolean;
}

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

// Replace [[PROJECT:slug]] and [[BLOG:slug]] tokens with clickable chips
function MessageContent({ content, onNavigate }: { content: string; onNavigate: (url: string) => void }) {
  const parts = content.split(/(\[\[(?:PROJECT|BLOG):[^\]]+\]\])/g);

  return (
    <>
      {parts.map((part, i) => {
        const projectMatch = part.match(/\[\[PROJECT:([^\]]+)\]\]/);
        const blogMatch = part.match(/\[\[BLOG:([^\]]+)\]\]/);

        if (projectMatch) {
          const slug = projectMatch[1];
          return (
            <button
              key={i}
              onClick={() => onNavigate(`/projects?project=${slug}`)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium mx-0.5 transition-opacity hover:opacity-80"
              style={{
                background: "rgba(83,58,253,0.15)",
                color: "#533afd",
                border: "1px solid rgba(83,58,253,0.3)",
              }}
            >
              🔗 {slug}
            </button>
          );
        }

        if (blogMatch) {
          const slug = blogMatch[1];
          return (
            <button
              key={i}
              onClick={() => onNavigate(`/blog/${slug}`)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium mx-0.5 transition-opacity hover:opacity-80"
              style={{
                background: "rgba(83,58,253,0.1)",
                color: "#533afd",
                border: "1px solid rgba(83,58,253,0.25)",
              }}
            >
              📝 {slug}
            </button>
          );
        }

        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export default function ChatPanel({ isOpen, onClose }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    setMessages((prev) => [...prev, { role: "user", content }]);
    setInput("");
    setIsLoading(true);

    // Show typing indicator while waiting
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "", typing: true },
    ]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content }),
      });

      if (!res.ok) throw new Error("Request failed");

      const { answer } = await res.json() as { answer: string; source: string };

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: answer,
          typing: false,
        };
        return updated;
      });
    } catch {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
          typing: false,
        };
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleNavigate = (url: string) => {
    onClose();
    router.push(url);
  };

  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Mobile backdrop */}
          {isMobile && (
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[299]"
              onClick={onClose}
            />
          )}

          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed z-[300] shadow-2xl overflow-hidden flex flex-col"
            style={
              isMobile
                ? {
                    inset: 0,
                    borderRadius: 0,
                    background: "#0a0a1a",
                    borderTop: "3px solid #533afd",
                  }
                : {
                    bottom: "96px",
                    right: "24px",
                    width: "380px",
                    height: "520px",
                    borderRadius: "16px",
                    background: "#0a0a1a",
                    borderTop: "3px solid #533afd",
                  }
            }
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3 border-b shrink-0"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full overflow-hidden shrink-0">
                  <Image
                    src="/images/avatar.png"
                    alt="Portfolio Assistant"
                    width={28}
                    height={28}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-white text-sm font-medium">Portfolio Assistant</span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close chat"
              >
                <X size={15} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
              {messages.length === 0 && (
                <div className="py-2">
                  <p className="text-sm text-center mb-4" style={{ color: "rgba(255,255,255,0.45)" }}>
                    Hi! Ask me anything about skills, projects, or availability.
                  </p>
                  <SuggestedQuestions onSelect={sendMessage} />
                </div>
              )}

              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className="max-w-[82%] px-3 py-2 text-sm leading-relaxed"
                    style={
                      msg.role === "user"
                        ? {
                            background: "#533afd",
                            color: "#ffffff",
                            borderRadius: "18px 18px 4px 18px",
                          }
                        : {
                            background: "rgba(255,255,255,0.06)",
                            color: "rgba(255,255,255,0.9)",
                            borderRadius: "18px 18px 18px 4px",
                            border: "1px solid rgba(255,255,255,0.08)",
                          }
                    }
                  >
                    {msg.typing ? (
                      <span className="flex gap-1 items-center py-0.5">
                        {[0, 150, 300].map((delay) => (
                          <span
                            key={delay}
                            className="w-1.5 h-1.5 rounded-full animate-bounce"
                            style={{
                              background: "rgba(255,255,255,0.45)",
                              animationDelay: `${delay}ms`,
                            }}
                          />
                        ))}
                      </span>
                    ) : (
                      <MessageContent content={msg.content} onNavigate={handleNavigate} />
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div
              className="p-3 border-t shrink-0"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about my work…"
                  disabled={isLoading}
                  className="flex-1 px-3 py-2 rounded-full text-sm border focus:outline-none transition-colors disabled:opacity-40"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    borderColor: "rgba(255,255,255,0.12)",
                    color: "rgba(255,255,255,0.9)",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#533afd")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="p-2.5 rounded-full transition-all disabled:opacity-40 hover:opacity-90 shrink-0"
                  style={{ background: "#533afd" }}
                  aria-label="Send"
                >
                  <Send size={15} className="text-white" />
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
