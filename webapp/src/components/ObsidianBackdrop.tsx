import React from 'react';

/**
 * Deep obsidian backdrop with slow-drifting electric cyan, deep indigo,
 * and warm amber radial mesh orbs beneath a subtle dot-grid overlay.
 */
export const ObsidianBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#07090e]"
    >
      {/* Electric Cyan Orb (Top-Left) */}
      <div
        className="animate-orb-a absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full blur-[130px] opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(34, 211, 238, 0.22) 0%, rgba(14, 116, 144, 0.08) 45%, transparent 72%)',
        }}
      />

      {/* Deep Indigo Orb (Center-Right) */}
      <div
        className="animate-orb-b absolute top-1/4 -right-40 h-[620px] w-[620px] rounded-full blur-[145px] opacity-80"
        style={{
          background:
            'radial-gradient(circle, rgba(99, 102, 241, 0.26) 0%, rgba(49, 46, 129, 0.1) 48%, transparent 75%)',
        }}
      />

      {/* Warm Amber Accent Orb (Bottom-Center/Left) */}
      <div
        className="animate-orb-c absolute -bottom-48 left-1/3 h-[500px] w-[500px] rounded-full blur-[140px] opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.16) 0%, rgba(180, 83, 9, 0.06) 45%, transparent 72%)',
        }}
      />

      {/* Subtle Dot-Grid Overlay */}
      <div className="bg-dot-grid absolute inset-0 opacity-75" />

      {/* Soft Edge Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, transparent 35%, rgba(7, 9, 14, 0.72) 100%)',
        }}
      />
    </div>
  );
};
