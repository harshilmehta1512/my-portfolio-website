"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const SplashScreen = dynamic(() => import("./SplashScreen"), { ssr: false });

export default function ClientSplashWrapper() {
  const [showSplash, setShowSplash] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const seen = sessionStorage.getItem("splashSeen");
    if (!seen) {
      setShowSplash(true);
    }
  }, []);

  const handleComplete = () => {
    sessionStorage.setItem("splashSeen", "1");
    setShowSplash(false);
  };

  if (!mounted) return null;
  if (!showSplash) return null;

  return <SplashScreen onComplete={handleComplete} />;
}
