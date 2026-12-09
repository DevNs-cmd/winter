import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ComfortCorner({ onSurprise, onSnowBurst }) {
  const [fireBoost, setFireBoost] = useState(false);
  const [cocoaOpen, setCocoaOpen] = useState(false);
  const [blanketWrapped, setBlanketWrapped] = useState(false);
  const [frostCount, setFrostCount] = useState(0);
  const [pillowOpen, setPillowOpen] = useState(false);
  const [cookieOpen, setCookieOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  return (
    <section
      id="comfort-scene"
      style={{
        position: 'relative',
        padding: 'clamp(4.5rem, 8vw, 7rem) 1.25rem',
        background:
          'linear-gradient(180deg, #fdf7ef 0%, #f5e6d8 48%, #ebd5c3 100%)',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '980px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '660px', margin: '0 auto 2.5rem' }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.78rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#8d6c78',
              marginBottom: '0.6rem',
            }}
          >
            Her Little Comfort Corner
          </span>

          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2.1rem, 4.8vw, 3.25rem)',
              fontWeight: 600,
              color: '#2c242b',
            }}
          >
            Come here, Cutue. Rest a little.
          </h2>

          <p
            style={{
              marginTop: '0.9rem',
              fontSize: 'clamp(0.96rem, 2vw, 1.06rem)',
              lineHeight: 1.75,
              color: '#5a4942',
              whiteSpace: 'pre-line',
            }}
          >
            {"You don't always have to be strong.\nYou don't always have to smile.\nYou can have slow days, difficult days and quiet days.\nYou deserve comfort on all of them."}
          </p>
        </div>

        {/* Interactive Cozy Room Canvas */}
        <div
          style={{
            position: 'relative',
            borderRadius: '28px',
            background: 'linear-gradient(180deg, #4b3832 0%, #5c433a 62%, #755648 100%)',
            border: '2px solid rgba(214, 178, 119, 0.4)',
            boxShadow: '0 28px 64px rgba(59, 39, 31, 0.24)',
            padding: 'clamp(1.25rem, 3.5vw, 2.5rem)',
            overflow: 'hidden',
          }}
        >
          {/* Warm Fairy Lights String at top */}
          <div
            aria-hidden="true"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0 1rem',
              marginBottom: '1.25rem',
            }}
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="animate-twinkle"
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '999px',
                  background: i % 2 === 0 ? '#ffe5a3' : '#f6c9d4',
                  boxShadow:
                    i % 2 === 0
                      ? '0 0 12px 3px rgba(255, 229, 163, 0.65)'
                      : '0 0 12px 3px rgba(246, 201, 212, 0.55)',
                  animationDelay: `${i * 0.22}s`,
                  transform: `translateY(${i % 2 === 0 ? 0 : 8}px)`,
                }}
              />
            ))}
          </div>

          {/* Room Interactive Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.5rem',
              alignItems: 'stretch',
            }}
          >
            {/* 1. Frosted Window (click to gather snowflakes) */}
            <motion.button
              type="button"
              onClick={() => setFrostCount((c) => Math.min(c + 3, 15))}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: '20px',
                padding: '1.25rem',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: '#fdf7ef',
              }}
            >
              <svg width="130" height="130" viewBox="0 0 130 130">
                <rect x="12" y="10" width="106" height="110" rx="14" fill="#2b4157" stroke="#d5bfa9" strokeWidth="6" />
                <line x1="65" y1="10" x2="65" y2="120" stroke="#d5bfa9" strokeWidth="4" />
                <line x1="12" y1="65" x2="118" y2="65" stroke="#d5bfa9" strokeWidth="4" />
                {/* Falling snow inside window */}
                {[
                  [32, 30], [48, 50], [88, 28], [98, 52], [35, 92], [90, 96],
                ].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="2.5" fill="#ffffff" opacity="0.85" />
                ))}
                {/* Extra gathered snowflakes on glass */}
                {Array.from({ length: frostCount }).map((_, i) => (
                  <text
                    key={i}
                    x={20 + ((i * 23) % 88)}
                    y={26 + ((i * 31) % 84)}
                    fontSize="11"
                    fill="#eaf4fc"
                  >
                    ❄
                  </text>
                ))}
              </svg>
              <div style={{ marginTop: '0.65rem' }}>
                <strong style={{ fontSize: '0.92rem', display: 'block', color: '#ffe8d6' }}>
                  Frosted Window
                </strong>
                <span style={{ fontSize: '0.78rem', color: '#dfc9bc' }}>
                  {frostCount > 0 ? `${frostCount} snowflakes gathered ❄` : 'Tap to gather snow on glass'}
                </span>
              </div>
            </motion.button>

            {/* 2. Glowing Fireplace + Hanging Heart + Cozy Cat */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: '20px',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                position: 'relative',
              }}
            >
              {/* Hidden Surprise #5: Mantel Heart for Snowfall Burst */}
              <motion.button
                type="button"
                aria-label="Heart on mantel"
                onClick={() => {
                  onSnowBurst?.();
                  onSurprise('hearth-heart');
                }}
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.9 }}
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '14px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  color: '#f6c9d4',
                }}
                title="Tap for a snowfall burst"
              >
                ♡
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setFireBoost((v) => !v)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                <svg width="150" height="130" viewBox="0 0 150 130">
                  {/* Warm firelight glow */}
                  <circle
                    cx="75"
                    cy="86"
                    r={fireBoost ? 64 : 46}
                    fill="rgba(244, 162, 97, 0.28)"
                    style={{ transition: 'r 0.4s ease' }}
                  />
                  {/* Brick/Wood Mantel */}
                  <rect x="20" y="24" width="110" height="12" rx="4" fill="#9c7361" />
                  <rect x="28" y="36" width="94" height="84" rx="6" fill="#7d5849" />
                  {/* Hearth opening */}
                  <path d="M44 120 L44 68 Q75 46 106 68 L106 120 Z" fill="#2c1d19" />
                  {/* Logs */}
                  <rect x="52" y="104" width="46" height="9" rx="4" fill="#5c3a2e" />
                  {/* Dancing Flames */}
                  <g className="animate-flame" style={{ transform: fireBoost ? 'scale(1.22)' : 'scale(1)' }}>
                    <path
                      d="M75 56 C89 74, 92 98, 75 106 C58 98, 61 74, 75 56 Z"
                      fill="#f4a261"
                    />
                    <path
                      d="M75 70 C84 82, 85 98, 75 105 C65 98, 66 82, 75 70 Z"
                      fill="#ffe5a3"
                    />
                  </g>
                </svg>
              </motion.button>

              {/* Hidden Surprise #6: Little Cat Holding a Heart */}
              <motion.button
                type="button"
                aria-label="Cozy cat holding heart"
                onClick={() => {
                  setCatOpen((v) => !v);
                  onSurprise('cozy-cat');
                }}
                whileHover={{ scale: 1.12 }}
                style={{
                  position: 'absolute',
                  bottom: '54px',
                  left: '14px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                }}
                title="Say hi to the kitty"
              >
                <svg width="42" height="42" viewBox="0 0 48 48">
                  <ellipse cx="24" cy="34" rx="12" ry="10" fill="#fdf7ef" />
                  <circle cx="24" cy="20" r="9.5" fill="#fdf7ef" />
                  <polygon points="15,15 17,6 22,12" fill="#fdf7ef" />
                  <polygon points="33,15 31,6 26,12" fill="#fdf7ef" />
                  <circle cx="21" cy="19" r="1.4" fill="#2c242b" />
                  <circle cx="27" cy="19" r="1.4" fill="#2c242b" />
                  <path
                    d="M24 31 C22 28, 18 30, 20 33 C21 35, 24 37, 24 37 C24 37, 27 35, 28 33 C30 30, 26 28, 24 31 Z"
                    fill="#f28aa4"
                  />
                </svg>
              </motion.button>

              <div>
                <strong style={{ fontSize: '0.92rem', display: 'block', color: '#ffe8d6' }}>
                  Warm Fireplace
                </strong>
                <span style={{ fontSize: '0.78rem', color: '#dfc9bc' }}>
                  {catOpen
                    ? 'Kitty says: Stay warm, Babygurll! ♡'
                    : fireBoost
                      ? 'Flames dancing extra bright ✨'
                      : 'Tap flames to stoke the fire'}
                </span>
              </div>
            </div>

            {/* 3. Soft Blanket & Pillow & Hot Chocolate */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: '20px',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.85rem',
              }}
            >
              {/* Blanket Button */}
              <motion.button
                type="button"
                onClick={() => setBlanketWrapped((v) => !v)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  background: 'rgba(246, 201, 212, 0.16)',
                  border: '1px solid rgba(246, 201, 212, 0.35)',
                  borderRadius: '14px',
                  padding: '0.85rem',
                  cursor: 'pointer',
                  color: '#fdf7ef',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#ffd9e3' }}>
                    {blanketWrapped ? '🧣 Snuggled in!' : '🧣 Soft Knitted Blanket'}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#e9cbd4' }}>Tap</span>
                </div>
                {blanketWrapped && (
                  <p className="font-hand" style={{ fontSize: '1.15rem', marginTop: '0.35rem', color: '#fff5f7' }}>
                    *wrapped you up like a warm little burrito, Princess* ♡
                  </p>
                )}
              </motion.button>

              {/* Hot Chocolate Button */}
              <motion.button
                type="button"
                onClick={() => setCocoaOpen((v) => !v)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  background: 'rgba(244, 162, 97, 0.16)',
                  border: '1px solid rgba(244, 162, 97, 0.35)',
                  borderRadius: '14px',
                  padding: '0.85rem',
                  cursor: 'pointer',
                  color: '#fdf7ef',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#ffe5c4' }}>
                    ☕ Warm Hot Chocolate
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#e9d3bd' }}>Tap</span>
                </div>
                {cocoaOpen && (
                  <p className="font-hand" style={{ fontSize: '1.15rem', marginTop: '0.35rem', color: '#fffaf3' }}>
                    Made with extra marshmallows & zero cold hands allowed. ♡
                  </p>
                )}
              </motion.button>

              {/* Pillow & Star Cookie Row */}
              <div style={{ display: 'flex', gap: '0.65rem' }}>
                {/* Hidden Surprise #7: Pillow Note */}
                <motion.button
                  type="button"
                  onClick={() => {
                    setPillowOpen((v) => !v);
                    onSurprise('cottage-pillow');
                  }}
                  whileHover={{ scale: 1.03 }}
                  style={{
                    flex: 1,
                    background: 'rgba(232, 225, 245, 0.16)',
                    border: '1px solid rgba(232, 225, 245, 0.35)',
                    borderRadius: '14px',
                    padding: '0.7rem',
                    cursor: 'pointer',
                    color: '#f2ecfa',
                    fontSize: '0.84rem',
                    fontWeight: 500,
                  }}
                >
                  🛏️ Soft Pillow
                </motion.button>

                {/* Hidden Surprise #8: Star-shaped Cookie */}
                <motion.button
                  type="button"
                  onClick={() => {
                    setCookieOpen((v) => !v);
                    onSurprise('star-cookie');
                  }}
                  whileHover={{ scale: 1.05, rotate: 6 }}
                  style={{
                    background: 'rgba(243, 228, 200, 0.18)',
                    border: '1px solid rgba(214, 178, 119, 0.42)',
                    borderRadius: '14px',
                    padding: '0.7rem 0.9rem',
                    cursor: 'pointer',
                    color: '#f7e5c2',
                    fontSize: '0.84rem',
                    fontWeight: 500,
                  }}
                >
                  ⭐ Cookie
                </motion.button>
              </div>

              <AnimatePresence>
                {(pillowOpen || cookieOpen) && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="font-hand"
                    style={{
                      background: 'rgba(255, 253, 249, 0.94)',
                      color: '#4a3630',
                      borderRadius: '12px',
                      padding: '0.6rem 0.85rem',
                      fontSize: '1.12rem',
                    }}
                  >
                    {cookieOpen
                      ? 'Secret cookie wish: I hope you always feel as adored as you are right now. ♡'
                      : 'Hidden note under the pillow: You are safe, loved, and my favourite person. ♡'}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
