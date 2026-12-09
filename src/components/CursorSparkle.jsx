import React, { useEffect, useState } from 'react';

export default function CursorSparkle() {
  const [pos, setPos] = useState({ x: -100, y: -100, visible: false });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReduced) return;

    let rafId;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const loop = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      setPos({ x: curX, y: curY, visible: targetX > 0 });
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        transform: 'translate(10px, 10px)',
        pointerEvents: 'none',
        zIndex: 55,
        transition: 'opacity 0.2s ease',
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
          stroke="#d6b277"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2.2" fill="#f6c9d4" />
      </svg>
    </div>
  );
}
