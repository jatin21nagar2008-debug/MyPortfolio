import React from 'react'

/**
 * Lightweight ambient background layer providing subtle film grain
 * and soft radial champagne lighting without distracting from content.
 */
export default function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle film grain texture */}
      <div className="grain-overlay absolute inset-0 opacity-[0.045]" />

      {/* Top-right soft warm champagne glow */}
      <div
        className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-35 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(185,146,118,0.28) 0%, rgba(248,247,244,0) 72%)',
        }}
      />

      {/* Bottom-left warm ambient depth */}
      <div
        className="absolute -bottom-48 left-[-12%] h-[460px] w-[460px] rounded-full opacity-25 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(185,146,118,0.22) 0%, rgba(248,247,244,0) 70%)',
        }}
      />
    </div>
  )
}
