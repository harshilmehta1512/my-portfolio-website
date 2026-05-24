"use client";

import dynamic from "next/dynamic";

const SkillGlobe = dynamic(() => import("./SkillGlobe"), {
  ssr: false,
  loading: () => (
    <div
      className="w-full h-96 rounded-2xl flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #0d253d, #1c1e54)" }}
    >
      <div className="text-white/40 text-sm">Loading 3D Globe...</div>
    </div>
  ),
});

export default function SkillGlobeClient() {
  return <SkillGlobe />;
}
