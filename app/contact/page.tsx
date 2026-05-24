"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  FileText,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/SocialIcons";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate form submission (replace with actual API call)
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "harshilmehta200103@gmail.com",
      href: "mailto:harshilmehta200103@gmail.com",
      color: "#533afd",
    },
    {
      icon: GithubIcon,
      label: "GitHub",
      value: "github.com/harshilmehta",
      href: "https://github.com/harshilmehta",
      color: "#0d253d",
    },
    {
      icon: LinkedinIcon,
      label: "LinkedIn",
      value: "linkedin.com/in/harshilmehta",
      href: "https://linkedin.com/in/harshilmehta",
      color: "#0077b5",
    },
    {
      icon: TwitterIcon,
      label: "Twitter",
      value: "@harshilmehta",
      href: "https://twitter.com/harshilmehta",
      color: "#1da1f2",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1
              className="text-4xl sm:text-5xl font-light text-ink mb-4"
              style={{ letterSpacing: "-1px" }}
            >
              Get in Touch
            </h1>
            <p className="text-ink-mute text-lg max-w-2xl">
              Interested in working together? I&apos;m always open to discussing
              new opportunities, collaborations, or just a good AI conversation.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <div>
            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6 rounded-2xl mb-8"
              style={{
                background:
                  "linear-gradient(135deg, rgba(83,58,253,0.08), rgba(249,107,238,0.05))",
                border: "1px solid rgba(83,58,253,0.15)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-medium text-ink">Currently Available</span>
              </div>
              <p className="text-ink-mute text-sm">
                Open to full-time AI/ML Engineer roles, consulting projects, and
                research collaborations. Typical response time: 24 hours.
              </p>
              <div className="flex items-center gap-1.5 mt-3 text-sm text-ink-mute">
                <MapPin size={14} className="text-primary" />
                Chicago, IL · Open to Remote
              </div>
            </motion.div>

            {/* Contact methods */}
            <div className="space-y-3 mb-8">
              {contactMethods.map(
                ({ icon: Icon, label, value, href, color }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={label !== "Email" ? "_blank" : undefined}
                    rel={label !== "Email" ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
                    className="flex items-center gap-4 p-4 rounded-xl border bg-white transition-all hover:shadow-md group"
                    style={{ borderColor: "#e3e8ee" }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}15` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div>
                      <div className="text-xs text-ink-mute">{label}</div>
                      <div className="text-sm font-medium text-ink group-hover:text-primary transition-colors">
                        {value}
                      </div>
                    </div>
                  </motion.a>
                )
              )}
            </div>

            {/* Resume */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-pill font-medium transition-all hover:opacity-90 text-white"
                style={{ background: "#0d253d" }}
              >
                <FileText size={16} />
                Download Resume (PDF)
              </a>
            </motion.div>
          </div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div
              className="p-8 rounded-2xl border bg-white"
              style={{ borderColor: "#e3e8ee" }}
            >
              <h2 className="text-xl font-medium text-ink mb-6">
                Send a Message
              </h2>

              {status === "sent" ? (
                <div className="text-center py-10">
                  <CheckCircle2
                    size={48}
                    className="mx-auto mb-4"
                    style={{ color: "#10b981" }}
                  />
                  <h3 className="text-lg font-medium text-ink mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-ink-mute text-sm">
                    Thanks for reaching out. I&apos;ll get back to you within 24
                    hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1.5">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((d) => ({ ...d, name: e.target.value }))
                        }
                        placeholder="John Doe"
                        className="w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors"
                        style={{ borderColor: "#e3e8ee", color: "#0d253d" }}
                        onFocus={(e) =>
                          (e.currentTarget.style.borderColor = "#533afd")
                        }
                        onBlur={(e) =>
                          (e.currentTarget.style.borderColor = "#e3e8ee")
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((d) => ({ ...d, email: e.target.value }))
                        }
                        placeholder="john@company.com"
                        className="w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors"
                        style={{ borderColor: "#e3e8ee", color: "#0d253d" }}
                        onFocus={(e) =>
                          (e.currentTarget.style.borderColor = "#533afd")
                        }
                        onBlur={(e) =>
                          (e.currentTarget.style.borderColor = "#e3e8ee")
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData((d) => ({
                          ...d,
                          subject: e.target.value,
                        }))
                      }
                      placeholder="Job opportunity / Collaboration / ..."
                      className="w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors"
                      style={{ borderColor: "#e3e8ee", color: "#0d253d" }}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderColor = "#533afd")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderColor = "#e3e8ee")
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-1.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((d) => ({
                          ...d,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors resize-none"
                      style={{ borderColor: "#e3e8ee", color: "#0d253d" }}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderColor = "#533afd")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderColor = "#e3e8ee")
                      }
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-pill font-medium text-white transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ background: "#533afd" }}
                  >
                    {status === "sending" ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Send size={16} />
                    )}
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </button>

                  {status === "error" && (
                    <p className="text-sm text-ruby text-center">
                      Something went wrong. Please email directly.
                    </p>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
