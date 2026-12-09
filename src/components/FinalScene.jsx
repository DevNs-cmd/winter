import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FinalScene({ onHug }) {
  const [hugged, setHugged] = useState(false);

  const handleHug = () => {
    setHugged(true);
    onHug?.();
  };

  return (
    <section
      id="final-scene"
      style={{
        position: 'relative',
        minHeight: '100vh',
        padding: 'clamp(5rem, 9vw, 7.5rem) 1.25rem 4rem',
        background:
          'linear-gradient(180deg, #ebd5c3 0%, #4b3d4e 22%, #2b2433 58%, #211c29 100%)',
        color: '#fdf7ef',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Warm golden lantern glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: hugged
            ? 'radial-gradient(circle at 50% 62%, rgba(246, 201, 212, 0.25) 0%, rgba(244, 162, 97, 0.14) 38%, transparent 70%)'
            : 'radial-gradient(circle at 50% 62%, rgba(244, 162, 97, 0.16) 0%, transparent 60%)',
          transition: 'background 0.8s ease',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '680px', width: '100%' }}>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif"
          style={{
            fontSize: 'clamp(1.7rem, 3.8vw, 2.5rem)',
            fontStyle: 'italic',
            color: '#f6c9d4',
          }}
        >
          One last thing, Baby...
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          style={{
            marginTop: '1.2rem',
            fontSize: 'clamp(1rem, 2.2vw, 1.15rem)',
            lineHeight: 1.8,
            color: '#efe6ea',
            whiteSpace: 'pre-line',
          }}
        >
          {"If the world ever feels too cold,\nI hope you remember that somewhere,\nthere's a boy who would happily\ngive you all his warmth."}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{
            marginTop: '1.5rem',
            fontSize: 'clamp(1rem, 2.2vw, 1.15rem)',
            lineHeight: 1.8,
            color: '#f7e9dc',
            whiteSpace: 'pre-line',
          }}
        >
          {"Thank you for being my favourite person,\nmy Babygurll, my Princess,\nmy Sunshine, my Apsaraaaa.\n\nI hope I make you feel\neven half as special as you are to me."}
        </motion.p>

        {/* Peaceful Night Garden Bench & Two Characters Under a Blanket */}
        <div style={{ maxWidth: '460px', margin: '2.25rem auto 1.75rem', position: 'relative' }}>
          <svg viewBox="0 0 420 220" style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
            {/* Snow ground */}
            <ellipse cx="210" cy="204" rx="195" ry="18" fill="rgba(235, 243, 250, 0.22)" />

            {/* Left Golden Lantern */}
            <g transform="translate(54, 86)">
              <rect x="8" y="28" width="4" height="86" fill="#6b5248" />
              <circle cx="10" cy="18" r="24" fill="rgba(244, 162, 97, 0.28)" className="animate-glow" />
              <rect x="2" y="8" width="16" height="20" rx="4" fill="#ffe5a3" stroke="#8a6554" strokeWidth="2" />
            </g>

            {/* Right Golden Lantern */}
            <g transform="translate(346, 86)">
              <rect x="8" y="28" width="4" height="86" fill="#6b5248" />
              <circle cx="10" cy="18" r="24" fill="rgba(244, 162, 97, 0.28)" className="animate-glow" />
              <rect x="2" y="8" width="16" height="20" rx="4" fill="#ffe5a3" stroke="#8a6554" strokeWidth="2" />
            </g>

            {/* Wooden Bench */}
            <rect x="115" y="138" width="190" height="10" rx="4" fill="#8b6655" />
            <rect x="115" y="156" width="190" height="8" rx="4" fill="#775546" />
            <rect x="128" y="140" width="8" height="58" rx="3" fill="#5e4135" />
            <rect x="284" y="140" width="8" height="58" rx="3" fill="#5e4135" />

            {/* Two characters sitting together */}
            {/* Him */}
            <motion.g
              animate={hugged ? { x: 8 } : { x: 0 }}
              transition={{ type: 'spring', stiffness: 120 }}
            >
              <circle cx="182" cy="108" r="18" fill="#e8be9e" />
              <path d="M164 106 Q167 86 182 86 Q197 86 200 106 Q190 96 182 97 Q174 96 164 106 Z" fill="#231c20" />
              <circle cx="177" cy="110" r="1.8" fill="#2c242b" />
              <circle cx="187" cy="110" r="1.8" fill="#2c242b" />
              <path d="M179 116 Q182 119 185 116" fill="none" stroke="#6f4438" strokeWidth="1.4" strokeLinecap="round" />
            </motion.g>

            {/* Her */}
            <motion.g
              animate={hugged ? { x: -10, rotate: -6 } : { x: 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 120 }}
              style={{ transformOrigin: '234px 128px' }}
            >
              <path d="M214 96 Q210 130 218 142 L250 142 Q258 130 254 96 Z" fill="#231c20" />
              <circle cx="234" cy="110" r="17" fill="#f7d7c4" />
              <path d="M217 107 Q222 90 234 90 Q246 90 251 107 Q242 98 234 100 Q226 98 217 107 Z" fill="#231c20" />
              <circle cx="229" cy="111" r="1.8" fill="#2c242b" />
              <circle cx="239" cy="111" r="1.8" fill="#2c242b" />
              <circle cx="225" cy="115" r="2.6" fill="#f29cb2" opacity="0.55" />
              <circle cx="243" cy="115" r="2.6" fill="#f29cb2" opacity="0.55" />
              <path d="M231 117 Q234 120 237 117" fill="none" stroke="#8a5a52" strokeWidth="1.4" strokeLinecap="round" />
            </motion.g>

            {/* Shared cozy knitted blanket */}
            <path
              d="M156 128 Q210 120 264 128 L272 172 Q210 180 148 172 Z"
              fill="#e9a4b7"
              stroke="#d68ca1"
              strokeWidth="2"
            />

            {/* Pink flowers at bench base */}
            {[
              [96, 194], [112, 198], [308, 197], [324, 192],
            ].map(([x, y], i) => (
              <g key={i} transform={`translate(${x}, ${y})`}>
                <circle cx="0" cy="0" r="5" fill="#f4b6c6" />
                <circle cx="3" cy="2" r="3.5" fill="#f9d5df" />
                <circle cx="0" cy="0" r="1.8" fill="#f3e4c8" />
              </g>
            ))}

            {/* Floating Heart when hugged */}
            {hugged && (
              <motion.text
                x="208"
                y="74"
                textAnchor="middle"
                fontSize="28"
                fill="#f6c9d4"
                initial={{ opacity: 0, y: 14, scale: 0.5 }}
                animate={{ opacity: 1, y: -4, scale: 1.15 }}
                transition={{ duration: 0.7 }}
              >
                ♡
              </motion.text>
            )}
          </svg>
        </div>

        {/* Final Interaction Button */}
        <motion.button
          type="button"
          onClick={handleHug}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          style={{
            background: hugged
              ? 'linear-gradient(135deg, #f6c9d4 0%, #f4a261 100%)'
              : 'linear-gradient(135deg, #f3b5c4 0%, #d97c93 100%)',
            color: '#ffffff',
            border: '1px solid rgba(255,255,255,0.45)',
            borderRadius: '999px',
            padding: '1rem 2.35rem',
            fontSize: '1.08rem',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 14px 36px rgba(246, 201, 212, 0.28)',
          }}
        >
          {hugged ? 'Hugged with all my warmth ♡' : 'Send me a virtual hug ♡'}
        </motion.button>

        <AnimatePresence>
          {hugged && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              style={{ marginTop: '2rem' }}
            >
              <p
                className="font-hand"
                style={{
                  fontSize: 'clamp(1.9rem, 4vw, 2.6rem)',
                  color: '#f9d5df',
                }}
              >
                Biggest hugggg for my Rishikaaaa ♡
              </p>
              <p
                style={{
                  marginTop: '0.85rem',
                  fontSize: '0.92rem',
                  letterSpacing: '0.08em',
                  color: '#d6b277',
                }}
              >
                Made with all my love, just for you.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
