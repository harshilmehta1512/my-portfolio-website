"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, MapPin, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/SocialIcons";

const socialLinks = [
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/harshilmehta" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com/in/harshilmehta" },
  { icon: TwitterIcon, label: "Twitter", href: "https://twitter.com/harshilmehta" },
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const [easterEgg, setEasterEgg] = useState(false);

  return (
    <footer
      className="border-t"
      style={{
        borderColor: "#e3e8ee",
        background: "#f6f9fc",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Social */}
          <div>
            <h3 className="text-sm font-semibold text-ink mb-4">Connect</h3>
            <div className="space-y-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-ink-mute hover:text-primary transition-colors text-sm"
                >
                  <Icon size={16} />
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation + Resume */}
          <div>
            <h3 className="text-sm font-semibold text-ink mb-4">Navigate</h3>
            <div className="space-y-2">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="block text-sm text-ink-mute hover:text-primary transition-colors"
                >
                  {label}
                </Link>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-ink-mute hover:text-primary transition-colors mt-3 pt-3 border-t border-hairline"
              >
                <FileText size={14} />
                Download Resume
              </a>
            </div>
          </div>

          {/* Column 3: Location + Email */}
          <div>
            <h3 className="text-sm font-semibold text-ink mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-ink-mute">
                <MapPin size={16} className="text-primary" />
                San Francisco, CA
              </div>
              <a
                href="mailto:harshilmehta200103@gmail.com"
                className="flex items-center gap-2 text-sm text-ink-mute hover:text-primary transition-colors"
              >
                <Mail size={16} className="text-primary" />
                harshilmehta200103@gmail.com
              </a>
              <div className="pt-4">
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-xs"
                  style={{
                    background: "rgba(83,58,253,0.08)",
                    color: "#533afd",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Available for opportunities
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-hairline flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-ink-mute">
          <button
            onClick={() => setEasterEgg(!easterEgg)}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            {easterEgg
              ? "🎉 Built with Next.js, Framer Motion, and too much coffee"
              : `© ${new Date().getFullYear()} Harshil Mehta`}
          </button>
          <span>AI/ML Engineer · San Francisco</span>
        </div>
      </div>
    </footer>
  );
}
