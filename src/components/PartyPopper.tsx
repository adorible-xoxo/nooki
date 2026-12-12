import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rotation: number;
  vRot: number;
  shape: 'rect' | 'circle' | 'star' | 'ribbon';
  alpha: number;
}

const CONFETTI_COLORS = [
  '#F4D991',
  '#E9A69A',
  '#BED0BD',
  '#DCEAF6',
  '#F0DCE8',
  '#C5D8EF',
  '#FF8A7A',
  '#FFD166',
];

export const PartyPopper: React.FC<{ burstKey?: string | number }> = ({ burstKey = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showCones, setShowCones] = useState(true);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setShowCones(false);
      return;
    }

    setShowCones(true);
    const hideTimer = setTimeout(() => setShowCones(false), 1900);

    const canvas = canvasRef.current;
    if (!canvas) return () => clearTimeout(hideTimer);
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => clearTimeout(hideTimer);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const W = window.innerWidth;
    const H = window.innerHeight;
    const shapes: Particle['shape'][] = ['rect', 'circle', 'star', 'ribbon'];
    const particles: Particle[] = [];

    // Left cannon + Right cannon burst
    const spawnBurst = (originX: number, originY: number, dirX: number) => {
      for (let i = 0; i < 65; i++) {
        const angle = (dirX > 0 ? -Math.PI / 3 : -2 * Math.PI / 3) + (Math.random() - 0.5) * 0.72;
        const speed = 9 + Math.random() * 14;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed * (0.75 + Math.random() * 0.45),
          vy: Math.sin(angle) * speed * (0.9 + Math.random() * 0.35),
          w: 7 + Math.random() * 7,
          h: 5 + Math.random() * 6,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.24,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          alpha: 1,
        });
      }
    };

    spawnBurst(36, H - 36, 1);
    spawnBurst(W - 36, H - 36, -1);

    let rafId = 0;
    const startTime = performance.now();

    const drawStar = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const inner = outer + Math.PI / 5;
        ctx.lineTo(x + Math.cos(outer) * r, y + Math.sin(outer) * r);
        ctx.lineTo(x + Math.cos(inner) * (r * 0.46), y + Math.sin(inner) * (r * 0.46));
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let alive = false;
      for (const p of particles) {
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.34;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (elapsed > 2200) {
          p.alpha = Math.max(0, p.alpha - 0.024);
        }

        if (p.alpha > 0.02 && p.y < window.innerHeight + 40) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.strokeStyle = '#303B49';
          ctx.lineWidth = 1.4;

          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.w * 0.42, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else if (p.shape === 'star') {
            drawStar(0, 0, p.w * 0.65);
          } else if (p.shape === 'ribbon') {
            ctx.beginPath();
            ctx.roundRect(-p.w * 0.8, -p.h * 0.25, p.w * 1.6, p.h * 0.5, 2);
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.roundRect(-p.w / 2, -p.h / 2, p.w, p.h, 2);
            ctx.fill();
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      if (alive && elapsed < 4200) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(hideTimer);
      window.removeEventListener('resize', resize);
    };
  }, [burstKey]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="block w-full h-full" />

      {showCones && (
        <>
          {/* Left Kawaii Party Popper */}
          <svg
            className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 w-16 h-16 sm:w-20 sm:h-20 screen-enter"
            viewBox="0 0 100 100"
            fill="none"
          >
            <g transform="rotate(28 50 55)">
              <path
                d="M36 30L64 30L50 86L36 30Z"
                fill="#F4D991"
                stroke="#303B49"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M40 46L60 46" stroke="#E9A69A" strokeWidth="5" strokeLinecap="round" />
              <path d="M44 62L56 62" stroke="#DCEAF6" strokeWidth="4.5" strokeLinecap="round" />
              <ellipse cx="50" cy="30" rx="14" ry="5" fill="#E9A69A" stroke="#303B49" strokeWidth="3" />
              <path d="M45 18L42 8" stroke="#E9A69A" strokeWidth="3" strokeLinecap="round" />
              <path d="M55 17L62 9" stroke="#BED0BD" strokeWidth="3" strokeLinecap="round" />
              <path d="M50 15V4" stroke="#F4D991" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>

          {/* Right Kawaii Party Popper */}
          <svg
            className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 w-16 h-16 sm:w-20 sm:h-20 screen-enter"
            viewBox="0 0 100 100"
            fill="none"
          >
            <g transform="rotate(-28 50 55)">
              <path
                d="M36 30L64 30L50 86L36 30Z"
                fill="#DCEAF6"
                stroke="#303B49"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M40 46L60 46" stroke="#F4D991" strokeWidth="5" strokeLinecap="round" />
              <path d="M44 62L56 62" stroke="#E9A69A" strokeWidth="4.5" strokeLinecap="round" />
              <ellipse cx="50" cy="30" rx="14" ry="5" fill="#BED0BD" stroke="#303B49" strokeWidth="3" />
              <path d="M45 18L38 9" stroke="#E9A69A" strokeWidth="3" strokeLinecap="round" />
              <path d="M55 17L58 8" stroke="#BED0BD" strokeWidth="3" strokeLinecap="round" />
              <path d="M50 15V4" stroke="#F4D991" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>
        </>
      )}
    </div>
  );
};
