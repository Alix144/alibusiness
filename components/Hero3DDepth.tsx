'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Compass, Sparkles } from 'lucide-react';

interface Hero3DDepthProps {
  className?: string;
  isRtl?: boolean;
}

interface Particle3D {
  x: number;
  y: number;
  z: number;
  prevZ: number;
  size: number;
  color: string;
  speedMultiplier: number;
}

interface WarpRing3D {
  z: number;
  radius: number;
  rotation: number;
  rotSpeed: number;
  color: string;
}

export function Hero3DDepth({ className = '', isRtl = false }: Hero3DDepthProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isHyperSpeed, setIsHyperSpeed] = useState(false);
  const isHyperSpeedRef = useRef(false);

  // Sync ref with state for animation loop
  const setHyper = (active: boolean) => {
    isHyperSpeedRef.current = active;
    setIsHyperSpeed(active);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    const updateCanvasSize = () => {
      if (!canvas || !container) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.resetTransform?.();
      ctx.scale(dpr, dpr);
    };

    updateCanvasSize();

    const resizeObserver = new ResizeObserver(() => {
      updateCanvasSize();
    });
    resizeObserver.observe(container);

    // 3D Depth Engine Configuration
    const FOV = 340;
    const MAX_DEPTH = 1500;
    const MIN_DEPTH = 12;
    const PARTICLE_COUNT = 340;

    // Palette harmonized with student portfolio brand: #8E1E69, #8351D4, #FF00D4, #9E468F, #38BDF8
    const COLORS = [
      'rgba(255, 255, 255, ',
      'rgba(255, 0, 212, ',   // #FF00D4
      'rgba(142, 30, 105, ',  // #8E1E69
      'rgba(131, 81, 212, ',  // #8351D4
      'rgba(158, 70, 143, ',  // #9E468F
      'rgba(216, 180, 254, ', // soft lavender
      'rgba(56, 189, 248, ',  // electric cyan
    ];

    // 1. Initialize 3D Stars
    const particles: Particle3D[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spread = Math.pow(Math.random(), 0.55) * 1100 + 40;
      particles.push({
        x: Math.cos(angle) * spread,
        y: Math.sin(angle) * spread * 0.85,
        z: Math.random() * MAX_DEPTH + MIN_DEPTH,
        prevZ: 0,
        size: Math.random() * 1.8 + 0.6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        speedMultiplier: Math.random() * 0.7 + 0.65,
      });
    }

    // 2. Initialize 3D Warp Tunnel Rings
    const RING_COUNT = 9;
    const rings: WarpRing3D[] = [];
    const ringColors = [
      'rgba(142, 30, 105, ',
      'rgba(131, 81, 212, ',
      'rgba(255, 0, 212, ',
      'rgba(158, 70, 143, ',
    ];

    for (let i = 0; i < RING_COUNT; i++) {
      rings.push({
        z: (i / RING_COUNT) * MAX_DEPTH + 100,
        radius: 440,
        rotation: (i * Math.PI) / 4,
        rotSpeed: (i % 2 === 0 ? 1 : -1) * 0.0028,
        color: ringColors[i % ringColors.length],
      });
    }

    // 3. Perspective Depth Floor Grid Lines
    const FLOOR_Y = 190;
    const gridColumns = [-700, -520, -360, -220, -100, 0, 100, 220, 360, 520, 700];

    // Interactive Steering & Camera Lerp
    let targetCamX = 0;
    let targetCamY = 0;
    let camX = 0;
    let camY = 0;
    let currentSpeed = 3.6;
    let gridOffsetZ = 0;

    // Pointer movement on parent section
    const parentSection = container.closest('section') || container;

    const handlePointerMove = (e: MouseEvent | PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetCamX = x * 1.8;
      targetCamY = y * 1.6;
    };

    const handlePointerLeave = () => {
      targetCamX = 0;
      targetCamY = 0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = container.getBoundingClientRect();
        const x = (touch.clientX - rect.left) / rect.width - 0.5;
        const y = (touch.clientY - rect.top) / rect.height - 0.5;
        targetCamX = x * 1.8;
        targetCamY = y * 1.6;
      }
    };

    parentSection.addEventListener('pointermove', handlePointerMove as EventListener, { passive: true });
    parentSection.addEventListener('pointerleave', handlePointerLeave as EventListener);
    parentSection.addEventListener('touchmove', handleTouchMove as EventListener, { passive: true });

    // Render Loop
    let lastTime = performance.now();

    const render = (time: number) => {
      const dt = Math.min((time - lastTime) / 16.666, 2.2);
      lastTime = time;

      // Smooth camera easing
      camX += (targetCamX - camX) * 0.055 * dt;
      camY += (targetCamY - camY) * 0.055 * dt;

      // Target speed calculation
      const targetSpeed = isHyperSpeedRef.current ? 13.5 : 3.6;
      currentSpeed += (targetSpeed - currentSpeed) * 0.075 * dt;
      gridOffsetZ = (gridOffsetZ + currentSpeed * 0.9 * dt) % 180;

      // Motion-blur clear
      ctx.fillStyle = isHyperSpeedRef.current ? 'rgba(12, 5, 23, 0.40)' : 'rgba(12, 5, 23, 0.62)';
      ctx.fillRect(0, 0, width, height);

      // Central Vanishing Point shifted dynamically by 3D steering
      const cx = width / 2 - camX * (width * 0.22);
      const cy = height / 2 - camY * (height * 0.18);

      // ==========================================
      // A. Draw 3D Perspective Grid Floor (Deep Horizon Ground Plane)
      // ==========================================
      const gridZMin = 40;
      const gridZMax = 1200;

      // Longitudinal lines converging into vanishing point
      for (let i = 0; i < gridColumns.length; i++) {
        const gx = gridColumns[i];
        const scaleFar = FOV / (gridZMax + FOV);
        const scaleNear = FOV / (gridZMin + FOV);

        const xFar = cx + gx * scaleFar;
        const yFar = cy + FLOOR_Y * scaleFar;
        const xNear = cx + gx * scaleNear;
        const yNear = cy + FLOOR_Y * scaleNear;

        const grad = ctx.createLinearGradient(xFar, yFar, xNear, yNear);
        grad.addColorStop(0, 'rgba(142, 30, 105, 0)');
        grad.addColorStop(0.35, 'rgba(131, 81, 212, 0.12)');
        grad.addColorStop(1, 'rgba(255, 0, 212, 0.28)');

        ctx.beginPath();
        ctx.moveTo(xFar, yFar);
        ctx.lineTo(xNear, yNear);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Transverse receding horizontal rungs moving forward
      const rungSpacing = 90;
      for (let z = gridZMin + gridOffsetZ; z < gridZMax; z += rungSpacing) {
        const scale = FOV / (z + FOV);
        const y = cy + FLOOR_Y * scale;
        const xLeft = cx + gridColumns[0] * scale;
        const xRight = cx + gridColumns[gridColumns.length - 1] * scale;

        const depthFactor = 1 - z / gridZMax;
        const alpha = Math.max(0, depthFactor * 0.25);

        ctx.beginPath();
        ctx.moveTo(xLeft, y);
        ctx.lineTo(xRight, y);
        ctx.strokeStyle = `rgba(158, 70, 143, ${alpha})`;
        ctx.lineWidth = Math.max(0.8, 1.6 * scale);
        ctx.stroke();
      }

      // ==========================================
      // B. Draw 3D Warp Tunnel Portal Rings
      // ==========================================
      for (let i = 0; i < rings.length; i++) {
        const ring = rings[i];
        ring.z -= currentSpeed * 0.95 * dt;
        ring.rotation += ring.rotSpeed * dt;

        if (ring.z <= MIN_DEPTH + 15) {
          ring.z = MAX_DEPTH;
        }

        const scale = FOV / (ring.z + FOV);
        const rx = ring.radius * scale * 1.5;
        const ry = ring.radius * scale * 0.78; // Perspective tilt
        const ringX = cx;
        const ringY = cy;

        // Smooth sinusoidal opacity fading in the distance and near the screen
        const depthAlpha = Math.sin((ring.z / MAX_DEPTH) * Math.PI);
        const opacity = Math.max(0, Math.min(depthAlpha * 0.42, 0.5));

        ctx.save();
        ctx.translate(ringX, ringY);
        ctx.rotate(ring.rotation + camX * 0.18);

        // Ring ellipse
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `${ring.color}${opacity})`;
        ctx.lineWidth = Math.max(1, 2.4 * scale * (isHyperSpeedRef.current ? 1.4 : 1));
        ctx.stroke();

        // 8 Futuristic geometric portal ticks along the ring perimeter
        const ticks = 8;
        ctx.strokeStyle = `${ring.color}${opacity * 0.75})`;
        ctx.lineWidth = 1;
        for (let t = 0; t < ticks; t++) {
          const tAngle = (t * Math.PI * 2) / ticks;
          const cosA = Math.cos(tAngle);
          const sinA = Math.sin(tAngle);
          const x1 = cosA * (rx * 0.94);
          const y1 = sinA * (ry * 0.94);
          const x2 = cosA * (rx * 1.06);
          const y2 = sinA * (ry * 1.06);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }

        ctx.restore();
      }

      // ==========================================
      // C. Draw 3D Starfield & Warp Velocity Streaks
      // ==========================================
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.prevZ = p.z;
        p.z -= currentSpeed * p.speedMultiplier * dt;

        if (p.z <= MIN_DEPTH) {
          p.z = MAX_DEPTH;
          p.prevZ = MAX_DEPTH;
          const angle = Math.random() * Math.PI * 2;
          const spread = Math.pow(Math.random(), 0.55) * 1100 + 40;
          p.x = Math.cos(angle) * spread;
          p.y = Math.sin(angle) * spread * 0.85;
        }

        // Current projected position
        const scale = FOV / (p.z + FOV);
        const px = cx + p.x * scale;
        const py = cy + p.y * scale;

        // Previous projected position for warp motion streak
        const prevScale = FOV / (p.prevZ + FOV);
        const prevPx = cx + p.x * prevScale;
        const prevPy = cy + p.y * prevScale;

        const depthProgress = 1 - p.z / MAX_DEPTH;
        const alpha = Math.min(1, Math.max(0.1, depthProgress * 1.15));
        const radius = Math.max(0.6, p.size * scale * (isHyperSpeedRef.current ? 1.6 : 1.2));

        // Draw motion streak line
        const streakDist = Math.hypot(px - prevPx, py - prevPy);
        if (streakDist > 1.2 || isHyperSpeedRef.current) {
          ctx.beginPath();
          ctx.moveTo(prevPx, prevPy);
          ctx.lineTo(px, py);
          ctx.strokeStyle = `${p.color}${alpha * (isHyperSpeedRef.current ? 0.92 : 0.68)})`;
          ctx.lineWidth = radius * 0.9;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Particle core
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${alpha})`;
        ctx.fill();

        // Foreground glow bloom on nearest particles
        if (p.z < 260 && radius > 1.7) {
          ctx.beginPath();
          ctx.arc(px, py, radius * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${alpha * 0.22})`;
          ctx.fill();
        }
      }

      // ==========================================
      // D. Deep Singularity Horizon Glow (Vanishing Point)
      // ==========================================
      const singGrad = ctx.createRadialGradient(cx, cy, 3, cx, cy, 260);
      singGrad.addColorStop(0, isHyperSpeedRef.current ? 'rgba(255, 0, 212, 0.45)' : 'rgba(255, 0, 212, 0.22)');
      singGrad.addColorStop(0.3, 'rgba(142, 30, 105, 0.16)');
      singGrad.addColorStop(0.65, 'rgba(131, 81, 212, 0.06)');
      singGrad.addColorStop(1, 'rgba(12, 5, 23, 0)');

      ctx.fillStyle = singGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 260, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      parentSection.removeEventListener('pointermove', handlePointerMove as EventListener);
      parentSection.removeEventListener('pointerleave', handlePointerLeave as EventListener);
      parentSection.removeEventListener('touchmove', handleTouchMove as EventListener);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none select-none overflow-hidden ${className}`}
      style={{
        WebkitMaskImage:
          'radial-gradient(ellipse 85% 72% at 50% 45%, #000 25%, rgba(0,0,0,0.85) 50%, rgba(0,0,0,0.25) 75%, transparent 92%)',
        maskImage:
          'radial-gradient(ellipse 85% 72% at 50% 45%, #000 25%, rgba(0,0,0,0.85) 50%, rgba(0,0,0,0.25) 75%, transparent 92%)',
      }}
    >
      {/* The 3D Depth Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />

      {/* Interactive 3D Depth Steer & Warp Control Pill */}
      <div className="pointer-events-auto absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#110521]/80 border border-white/15 backdrop-blur-md text-[11px] sm:text-xs text-white/80 shadow-xl transition-all duration-300 hover:border-purple-400/50">
        <Compass className="w-3.5 h-3.5 text-purple-400 shrink-0 animate-spin-slow" />
        <span className="hidden sm:inline text-white/60">
          {isRtl ? 'حرك المؤشر للتوجيه ثلاثي الأبعاد' : 'Move cursor to steer 3D depth'}
        </span>
        <span className="hidden sm:inline text-white/30">•</span>
        <button
          type="button"
          onClick={() => setHyper(!isHyperSpeed)}
          onPointerDown={() => setHyper(true)}
          onPointerUp={() => setHyper(false)}
          className={`px-2.5 py-0.5 rounded-full font-semibold transition-all inline-flex items-center gap-1.5 cursor-pointer ${
            isHyperSpeed
              ? 'bg-[#FF00D4] text-white shadow-[0_0_15px_rgba(255,0,212,0.8)]'
              : 'bg-white/10 hover:bg-white/20 text-purple-200'
          }`}
          title={isRtl ? 'غوص عميق فائق السرعة' : 'Hyper Dive Speed'}
        >
          <Sparkles className="w-3 h-3" />
          <span>{isHyperSpeed ? (isRtl ? 'فائق السرعة!' : 'Hyper Speed!') : (isRtl ? 'غوص عميق' : 'Dive Deep')}</span>
        </button>
      </div>
    </div>
  );
}

