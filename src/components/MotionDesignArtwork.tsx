import { useEffect, useRef } from 'react';

interface MotionDesignArtworkProps {
  className?: string;
}

/**
 * Interactive kinetic motion-graphics composition used for Project 05 (Visual Experiences)
 * whenever thumbnailUrl in src/data/projects.ts is left empty.
 */
export function MotionDesignArtwork({ className = '' }: MotionDesignArtworkProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (now: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;

      // Deep charcoal backdrop
      ctx.fillStyle = '#0c0c0e';
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural grid hairlines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      const cols = 6;
      const rows = 4;
      for (let i = 1; i < cols; i++) {
        const x = (width / cols) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let j = 1; j < rows; j++) {
        const y = (height / rows) * j;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseRadius = Math.min(width, height) * 0.3;

      // Kinetic concentric wave rings
      for (let ring = 0; ring < 14; ring++) {
        const progress = ring / 14;
        const radius = baseRadius * (0.28 + progress * 0.95);
        const phase = t * 0.85 - ring * 0.25;
        const opacity = 0.08 + (1 - progress) * 0.22;

        ctx.beginPath();
        const segments = 96;
        for (let s = 0; s <= segments; s++) {
          const angle = (s / segments) * Math.PI * 2;
          const wave =
            Math.sin(angle * 3 + phase) * (8 * (1 - progress * 0.35)) +
            Math.cos(angle * 5 - phase * 0.6) * 4;
          const r = radius + wave;
          const px = cx + Math.cos(angle) * r;
          const py = cy + Math.sin(angle) * r * 0.78;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();

        if (ring === 4 || ring === 9) {
          ctx.strokeStyle = `rgba(229, 169, 60, ${opacity + 0.25})`;
          ctx.lineWidth = 1.4;
        } else {
          ctx.strokeStyle = `rgba(244, 243, 239, ${opacity})`;
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }

      // Precision center aperture crosshair
      ctx.strokeStyle = 'rgba(229, 169, 60, 0.65)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 14, cy);
      ctx.lineTo(cx + 14, cy);
      ctx.moveTo(cx, cy - 14);
      ctx.lineTo(cx, cy + 14);
      ctx.stroke();

      if (!reducedMotion) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className={`relative w-full h-full bg-[#0c0c0e] overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080809]/40 via-transparent to-transparent" />
    </div>
  );
}
