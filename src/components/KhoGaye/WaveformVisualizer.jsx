import React, { useEffect, useRef } from 'react';
import { khoGayeAudio } from './KhoGayeAudioEngine';

export default function WaveformVisualizer({ isPlaying }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const barCount = 24;
    let rafId;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const freq = khoGayeAudio.getFrequencyData();
      const barWidth = Math.max(2, (w - (barCount - 1) * 3) / barCount);

      for (let i = 0; i < barCount; i++) {
        let norm = 0.14;
        if (isPlaying && freq && freq.length > i) {
          norm = Math.max(0.14, freq[i] / 255);
        } else if (isPlaying) {
          norm = 0.25 + Math.abs(Math.sin(Date.now() * 0.005 + i * 0.6)) * 0.5;
        }
        const barH = Math.max(4, norm * (h - 4));
        const x = i * (barWidth + 3);
        const y = (h - barH) / 2;

        ctx.fillStyle = isPlaying ? '#d9b984' : 'rgba(217, 185, 132, 0.45)';
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      width={132}
      height={28}
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0 }}
    />
  );
}
