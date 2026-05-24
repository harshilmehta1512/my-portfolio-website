"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import dynamic from "next/dynamic";
import ChatPanel from "./ChatPanel";

// Load Three.js scene client-side only — never SSR
const ChatAvatarScene = dynamic(() => import("./ChatAvatarScene"), {
  ssr: false,
  loading: () => (
    <div
      className="w-full h-full rounded-full"
      style={{ background: "linear-gradient(135deg, #533afd, #4434d4)" }}
    />
  ),
});

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => {
      if (!isOpen) setShowTooltip(true);
    }, 8000);
    return () => clearTimeout(show);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!showTooltip) return;
    const hide = setTimeout(() => setShowTooltip(false), 3000);
    return () => clearTimeout(hide);
  }, [showTooltip]);

  const handleOpen = () => {
    setShowTooltip(false);
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      <ChatPanel isOpen={isOpen} onClose={() => setIsOpen(false)} />

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && !isOpen && (
          <motion.div
            key="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-[289] px-3 py-2 rounded-xl text-sm text-white shadow-lg pointer-events-none whitespace-nowrap"
            style={{
              background: "#1c1e54",
              border: "1px solid rgba(83,58,253,0.4)",
            }}
          >
            Ask me anything about my work ↗
            <span
              className="absolute bottom-[-6px] right-5 w-3 h-3 rotate-45"
              style={{
                background: "#1c1e54",
                borderRight: "1px solid rgba(83,58,253,0.4)",
                borderBottom: "1px solid rgba(83,58,253,0.4)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat button */}
      <div className="fixed bottom-6 right-6 z-[290]">
        {/* Pulse ring */}
        {!isOpen && (
          <motion.div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{ background: "#533afd" }}
            animate={{ scale: [1, 1.6, 1.6], opacity: [0.45, 0, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatDelay: 2.5,
              ease: "easeOut",
            }}
          />
        )}

        <motion.button
          onClick={handleOpen}
          className="relative w-14 h-14 rounded-full shadow-xl overflow-hidden flex items-center justify-center"
          style={{ background: "#0d1a3a" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label={isOpen ? "Close chat" : "Open chat"}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: "#533afd" }}
              >
                <X size={22} className="text-white" />
              </motion.div>
            ) : (
              <motion.div
                key="orb"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0"
              >
                <ChatAvatarScene />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </>
  );
}
