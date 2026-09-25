'use client';

import React from 'react';

interface OrbitGraphicProps {
  className?: string;
}

export function OrbitGraphic({ className = '' }: OrbitGraphicProps) {
  return (
    <div
      id="orbit-graphic-container"
      aria-hidden="true"
      className={`pointer-events-none select-none relative flex items-center justify-center ${className}`}
    >
      {/* Outer ambient glow */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-[#8E1E69]/20 via-[#8351D4]/20 to-transparent blur-3xl" />

      {/* Orbit circular ring track */}
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[380px] md:h-[380px] rounded-full border border-white/10 flex items-center justify-center">
        {/* Subtle second concentric ring */}
        <div className="absolute inset-4 rounded-full border border-white/[0.04]" />

        {/* The Central Glowing Sun Sphere */}
        <div
          id="sun-sphere"
          className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#ffd54f] via-[#ff9100] to-[#ff3d00] animate-sun-pulse flex items-center justify-center"
        >
          {/* Internal corona highlight */}
          <div className="w-8 h-8 rounded-full bg-white/40 blur-xs" />
        </div>

        {/* Orbiting Moon Track Arm */}
        <div className="absolute inset-0 w-full h-full rounded-full animate-orbit">
          {/* The Moon Sphere perched on the ring perimeter */}
          <div
            id="moon-sphere"
            className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-b from-[#ffffff] to-[#e2e8f0] shadow-[0_0_15px_rgba(255,255,255,0.9),0_0_30px_rgba(158,70,143,0.5)] border border-white/80"
          >
            {/* Subtle lunar surface texture spot */}
            <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-slate-300/40" />
          </div>
        </div>
      </div>
    </div>
  );
}
