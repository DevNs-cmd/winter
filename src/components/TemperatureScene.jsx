import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TemperatureScene({ onWarmthBurst }) {
  const trackRef = useRef(null);
  const [closeness, setCloseness] = useState(0); // 0 (cold/apart) -> 1 (warm/together)
  const [isTogether, setIsTogether] = useState(false);

  const handleDrag = (_, info) => {
    const track = trackRef.current;
    if (!track) return;
    const maxDist = Math.min(track.offsetWidth * 0.42, 220);
    const progress = Math.max(0, Math.min(1, info.offset.x / maxDist));
    setCloseness(progress);
    if (progress > 0.78 && !isTogether) {
      setIsTogether(true);
      onWarmthBurst?.();
    }
  };

  const handleStealWarmth = () => {
    setCloseness(1);
    setIsTogether(true);
    onWarmthBurst?.();
  };

  const handleReset = () => {
    setCloseness(0);
    setIsTogether(false);
  };

  // Interpolate background from icy powder blue to warm cream & blush
  const warmOpacity = isTogether ? 1 : closeness;

  return (
    <section
      id="temperature-scene"
      style={{
        position: 'relative',
        minHeight: '95vh',
        padding: 'clamp(4rem, 8vw, 6.5rem) 1.25rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #dceaf5 0%, #eaf2f8 50%, #fdf7ef 100%)',
      }}
    >
      {/* Winteristic Snowing Background Image */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/temp-cold-winter.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(1.04) saturate(0.95)',
          pointerEvents: 'none',
        }}
      />

      {/* Dynamic Warm Romantic Comfort Background Crossfade */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: warmOpacity,
          transition: 'opacity 0.9s ease',
          backgroundImage: 'url(/images/temp-warm-love.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          pointerEvents: 'none',
        }}
      />

      {/* Soft readable veil */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: isTogether
            ? 'radial-gradient(circle at 50% 45%, rgba(255, 245, 238, 0.72) 0%, rgba(253, 236, 240, 0.58) 65%, rgba(253, 247, 239, 0.85) 100%)'
            : 'radial-gradient(circle at 50% 45%, rgba(242, 248, 255, 0.74) 0%, rgba(226, 239, 250, 0.6) 65%, rgba(253, 247, 239, 0.86) 100%)',
          transition: 'background 0.8s ease',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '820px', width: '100%', textAlign: 'center' }}>
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            display: 'inline-block',
            fontSize: '0.78rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#8d6c78',
            marginBottom: '0.75rem',
          }}
        >
          Our Little Thing
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-serif"
          style={{
            fontSize: 'clamp(2rem, 4.8vw, 3.25rem)',
            fontWeight: 600,
            color: '#2c242b',
            lineHeight: 1.18,
            whiteSpace: 'pre-line',
          }}
        >
          {"You're my little snowflake.\nI'm your personal heater."}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{
            fontSize: 'clamp(0.98rem, 2vw, 1.1rem)',
            color: '#5f525c',
            lineHeight: 1.75,
            marginTop: '1rem',
            whiteSpace: 'pre-line',
          }}
        >
          {"You're always cold, I'm always warm.\nI guess that's one more reason\nwe belong next to each other."}
        </motion.p>

        {/* Interactive Stage */}
        <div
          ref={trackRef}
          style={{
            position: 'relative',
            marginTop: '2.5rem',
            padding: '2.4rem 1.25rem',
            borderRadius: '28px',
            background: 'rgba(255, 255, 255, 0.56)',
            backdropFilter: 'blur(14px)',
            border: '1px solid rgba(255, 255, 255, 0.85)',
            boxShadow: '0 20px 50px rgba(44, 36, 43, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: '260px',
            overflow: 'hidden',
          }}
        >
          {/* Her Character (Snowflake + Oversized Sweater, Draggable) */}
          <motion.div
            drag={isTogether ? false : 'x'}
            dragConstraints={{ left: 0, right: 220 }}
            dragElastic={0.08}
            onDrag={handleDrag}
            animate={
              isTogether
                ? { x: 'clamp(76px, 21vw, 255px)', scale: 1.05, rotate: 4 }
                : { x: 0, scale: 1, rotate: 0 }
            }
            transition={{ type: 'spring', stiffness: 110, damping: 16 }}
            style={{
              position: 'relative',
              zIndex: 12,
              cursor: isTogether ? 'default' : 'grab',
              touchAction: 'pan-y',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              userSelect: 'none',
            }}
          >
            {/* Snowflakes that melt into flowers as closeness grows */}
            <div style={{ position: 'relative', width: 'clamp(96px, 24vw, 130px)', height: 'clamp(112px, 27vw, 148px)' }}>
              <svg viewBox="0 0 130 148" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                {/* Cold aura */}
                <circle
                  cx="65"
                  cy="78"
                  r="54"
                  fill={isTogether ? 'rgba(246, 201, 212, 0.35)' : 'rgba(186, 218, 244, 0.38)'}
                  style={{ transition: 'fill 0.5s ease' }}
                />
                {/* Tiny snowflakes OR blooming flowers */}
                {[
                  { x: 18, y: 36 },
                  { x: 112, y: 42 },
                  { x: 22, y: 110 },
                ].map((p, idx) =>
                  warmOpacity > 0.55 ? (
                    <g key={idx} transform={`translate(${p.x}, ${p.y})`}>
                      <circle cx="0" cy="0" r="4.5" fill="#f4b6c6" />
                      <circle cx="4" cy="2" r="3.5" fill="#f9d5df" />
                      <circle cx="-3" cy="3" r="3.5" fill="#f9d5df" />
                      <circle cx="0" cy="1" r="1.8" fill="#f3e4c8" />
                    </g>
                  ) : (
                    <text key={idx} x={p.x - 5} y={p.y + 4} fontSize="13" fill="#7aa9cc">
                      ❄
                    </text>
                  )
                )}

                {/* Hair back */}
                <path d="M40 42 Q35 84 44 102 L86 102 Q95 84 90 42 Z" fill="#2c242b" />
                {/* Oversized cozy winter sweater */}
                <path
                  d="M36 84 Q65 76 94 84 L104 128 Q65 136 26 128 Z"
                  fill="#f3c6d3"
                  stroke="#e3a7b8"
                  strokeWidth="1.5"
                />
                {/* Sweater sleeves */}
                <ellipse cx="32" cy="108" rx="10" ry="16" transform="rotate(18 32 108)" fill="#f3c6d3" />
                <ellipse cx="98" cy="106" rx="10" ry="16" transform="rotate(-18 98 106)" fill="#f3c6d3" />
                {/* Head */}
                <circle cx="65" cy="54" r="24" fill="#f7d7c4" />
                {/* Hair bangs */}
                <path d="M41 50 Q47 28 65 28 Q83 28 89 50 Q76 38 65 42 Q54 38 41 50 Z" fill="#2c242b" />
                {/* Eyes & blush */}
                <circle cx="57" cy="55" r="2.3" fill="#2c242b" />
                <circle cx="73" cy="55" r="2.3" fill="#2c242b" />
                <circle cx="51" cy="60" r="3.5" fill="#f29cb2" opacity="0.55" />
                <circle cx="79" cy="60" r="3.5" fill="#f29cb2" opacity="0.55" />
                <path d="M60 63 Q65 67 70 63" fill="none" stroke="#8a5a52" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <span
              className="font-hand"
              style={{
                fontSize: '1.15rem',
                color: '#7a6370',
                marginTop: '-4px',
              }}
            >
              {isTogether ? 'Finally warm... right next to you ♡' : 'Drag me closer →'}
            </span>
          </motion.div>

          {/* Center Glowing Heart when together */}
          <AnimatePresence>
            {isTogether && (
              <motion.div
                initial={{ opacity: 0, scale: 0.4, y: 12 }}
                animate={{ opacity: 1, scale: 1.15, y: -12 }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ type: 'spring', stiffness: 180, damping: 14 }}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '36%',
                  transform: 'translate(-50%, -50%)',
                  zIndex: 20,
                  pointerEvents: 'none',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '999px',
                    background: 'radial-gradient(circle, rgba(255,214,153,0.9) 0%, rgba(246,201,212,0.75) 60%, transparent 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.9rem',
                    color: '#d95b7b',
                    filter: 'drop-shadow(0 6px 18px rgba(217, 124, 147, 0.45))',
                  }}
                >
                  ♡
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Him Character (Warm Golden Aura) */}
          <motion.div
            animate={
              isTogether
                ? { x: 'clamp(-255px, -21vw, -76px)', scale: 1.05, rotate: -3 }
                : { x: 0, scale: 1, rotate: 0 }
            }
            transition={{ type: 'spring', stiffness: 110, damping: 16 }}
            style={{
              position: 'relative',
              zIndex: 11,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div style={{ position: 'relative', width: 'clamp(96px, 24vw, 130px)', height: 'clamp(112px, 27vw, 148px)' }}>
              <svg viewBox="0 0 130 148" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                {/* Warm golden aura */}
                <circle
                  cx="65"
                  cy="78"
                  r="58"
                  fill="rgba(244, 162, 97, 0.32)"
                  className="animate-glow"
                />
                {/* Little warmth sparkles */}
                <circle cx="22" cy="40" r="3" fill="#f4a261" className="animate-twinkle" />
                <circle cx="108" cy="46" r="2.8" fill="#d6b277" className="animate-twinkle" />

                {/* Cozy warm sweater */}
                <path
                  d="M36 82 Q65 74 94 82 L102 128 Q65 136 28 128 Z"
                  fill="#6c5248"
                  stroke="#533d35"
                  strokeWidth="1.5"
                />
                <ellipse cx="32" cy="106" rx="9" ry="15" transform="rotate(15 32 106)" fill="#6c5248" />
                <ellipse cx="98" cy="108" rx="9" ry="15" transform="rotate(-15 98 108)" fill="#6c5248" />
                {/* Head */}
                <circle cx="65" cy="52" r="24" fill="#e8be9e" />
                {/* Hair */}
                <path d="M40 48 Q42 22 65 22 Q88 22 90 48 Q77 35 65 36 Q52 35 40 48 Z" fill="#231c20" />
                {/* Eyes & warm smile */}
                <circle cx="57" cy="54" r="2.3" fill="#2c242b" />
                <circle cx="73" cy="54" r="2.3" fill="#2c242b" />
                <path d="M59 63 Q65 68 71 63" fill="none" stroke="#6f4438" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </div>
            <span
              className="font-hand"
              style={{
                fontSize: '1.15rem',
                color: '#8f6142',
                marginTop: '-4px',
              }}
            >
              Personal heater ☀
            </span>
          </motion.div>
        </div>

        {/* Action Button */}
        <div style={{ marginTop: '1.85rem', display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
          <motion.button
            type="button"
            onClick={handleStealWarmth}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            style={{
              background: isTogether
                ? 'linear-gradient(135deg, #f4a261 0%, #e598ad 100%)'
                : 'linear-gradient(135deg, #f6c9d4 0%, #e7a4b5 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '999px',
              padding: '0.85rem 2rem',
              fontSize: '1rem',
              fontWeight: 500,
              cursor: 'pointer',
              boxShadow: '0 10px 26px rgba(217, 124, 147, 0.25)',
            }}
          >
            {isTogether ? 'All warmed up ♡' : 'Steal some warmth, Baby ♡'}
          </motion.button>

          {isTogether && (
            <button
              type="button"
              onClick={handleReset}
              style={{
                background: 'rgba(255,255,255,0.75)',
                border: '1px solid rgba(214, 178, 119, 0.45)',
                color: '#635761',
                borderRadius: '999px',
                padding: '0.85rem 1.4rem',
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              Do it again
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
