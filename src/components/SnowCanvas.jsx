import React, { useEffect, useRef } from 'react';

export default function SnowCanvas({ petalMode = false, burstSignal = 0, swirlMode = false }) {
  const canvasRef = useRef(null);
  const modeRef = useRef({ petalMode, swirlMode });
  const burstRef = useRef([]);

  useEffect(() => {
    modeRef.current = { petalMode, swirlMode };
  }, [petalMode, swirlMode]);

  useEffect(() => {
    if (burstSignal === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Spawn a gentle burst of snowflakes & tiny pink hearts/sparkles
    for (let i = 0; i < 48; i++) {
      const angle = (Math.PI * 2 * i) / 48 + Math.random() * 0.3;
      const speed = 1.6 + Math.random() * 3.8;
      burstRef.current.push({
        x: canvas.width * (0.25 + Math.random() * 0.5),
        y: canvas.height * (0.25 + Math.random() * 0.4),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        r: 2.5 + Math.random() * 4,
        alpha: 1,
        isPink: Math.random() > 0.45,
      });
    }
  }, [burstSignal]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = width < 640 ? 45 : 85;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.4 + Math.random() * 3.6,
      speedY: 0.45 + Math.random() * 1.15,
      drift: (Math.random() - 0.5) * 0.45,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.35 + Math.random() * 0.55,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.03,
    }));

    let animId;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const { petalMode: isPetals, swirlMode: isSwirl } = modeRef.current;

      for (const f of flakes) {
        f.phase += 0.015;
        f.rot += f.rotSpeed;
        const wind = isSwirl ? Math.sin(f.phase * 2.4) * 2.4 : Math.sin(f.phase) * 0.45;
        f.x += f.drift + wind;
        f.y += isSwirl ? f.speedY * 2.1 : f.speedY;

        if (f.y > height + 12) {
          f.y = -12;
          f.x = Math.random() * width;
        }
        if (f.x > width + 12) f.x = -12;
        if (f.x < -12) f.x = width + 12;

        ctx.save();
        ctx.translate(f.x, f.y);
        if (isPetals) {
          ctx.rotate(f.rot);
          ctx.globalAlpha = Math.min(f.opacity + 0.15, 0.85);
          ctx.fillStyle = f.r > 3 ? '#f4b6c6' : '#f9d5df';
          ctx.beginPath();
          ctx.ellipse(0, 0, f.r * 1.45, f.r * 0.85, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = f.opacity;
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, f.r * 1.6);
          grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
          grad.addColorStop(1, 'rgba(220, 234, 245, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, f.r * 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Render burst particles
      for (let i = burstRef.current.length - 1; i >= 0; i--) {
        const p = burstRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.alpha -= 0.014;
        if (p.alpha <= 0) {
          burstRef.current.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.isPink ? '#f29cb2' : '#ffffff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 40,
      }}
    />
  );
}
