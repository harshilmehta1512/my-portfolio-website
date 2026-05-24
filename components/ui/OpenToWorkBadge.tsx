"use client";

export default function OpenToWorkBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
      </span>
      Open to Work
    </span>
  );
}
