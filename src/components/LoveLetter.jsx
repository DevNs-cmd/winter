import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LOVE_LETTER } from '../data/content';

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="letter-scene"
      style={{
        position: 'relative',
        minHeight: '90vh',
        padding: 'clamp(4.5rem, 8vw, 7rem) 1.25rem',
        background:
          'linear-gradient(180deg, #f3ebf7 0%, #f7ece4 38%, #efe0d3 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Subtle snowy window & warm candlelight ambiance */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '8%',
          right: '6%',
          width: '140px',
          height: '180px',
          borderRadius: '70px 70px 10px 10px',
          background: 'linear-gradient(180deg, #cfe0ef 0%, #e8eff6 100%)',
          border: '6px solid #d5bfa9',
          opacity: 0.45,
          pointerEvents: 'none',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, borderRight: '3px solid #d5bfa9', width: '50%' }} />
        <div style={{ position: 'absolute', top: '52%', left: 0, right: 0, height: '3px', background: '#d5bfa9' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '720px', width: '100%', textAlign: 'center' }}>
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
          A Little Letter For My Princess
        </span>

        <h2
          className="font-serif"
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 3.1rem)',
            fontWeight: 600,
            color: '#2c242b',
            marginBottom: '2rem',
          }}
        >
          {isOpen ? 'Read slowly, Baby ♡' : 'Something I wrote just for you'}
        </h2>

        {/* Candlelight & Rose decorative row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            gap: '2.5rem',
            marginBottom: '1.25rem',
          }}
        >
          {/* Flickering Candle SVG */}
          <svg width="44" height="68" viewBox="0 0 44 68" aria-hidden="true">
            <circle cx="22" cy="18" r="16" fill="rgba(244, 162, 97, 0.25)" className="animate-glow" />
            <path
              d="M22 6 C26 12, 27 18, 22 22 C17 18, 18 12, 22 6 Z"
              fill="#f4a261"
              className="animate-flame"
            />
            <path d="M22 11 C24 14, 24 18, 22 20 C20 18, 20 14, 22 11 Z" fill="#ffe5a3" />
            <rect x="13" y="23" width="18" height="36" rx="4" fill="#fdf7ef" stroke="#e5d5c5" />
            <ellipse cx="22" cy="61" rx="14" ry="4" fill="#d6b277" />
          </svg>

          {/* Little Rose */}
          <svg width="42" height="56" viewBox="0 0 42 56" aria-hidden="true">
            <path d="M21 50 Q21 32 21 22" stroke="#6f9482" strokeWidth="2.2" fill="none" />
            <circle cx="21" cy="18" r="9" fill="#f2a7ba" />
            <circle cx="17" cy="16" r="5.5" fill="#f8ccd8" />
            <circle cx="24" cy="17" r="5" fill="#e58ca5" />
            <circle cx="21" cy="18" r="2.5" fill="#d96b88" />
          </svg>
        </div>

        {/* Interactive Envelope -> Unfolded Letter */}
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="envelope"
              type="button"
              onClick={() => setIsOpen(true)}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '430px',
                margin: '0 auto',
                aspectRatio: '1.48 / 1',
                background: 'linear-gradient(145deg, #fffaf3 0%, #f6eadc 100%)',
                border: '1px solid rgba(214, 178, 119, 0.5)',
                borderRadius: '14px',
                boxShadow: '0 22px 50px rgba(92, 64, 51, 0.14)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem',
                overflow: 'hidden',
              }}
            >
              {/* Envelope Flap Lines */}
              <svg
                viewBox="0 0 400 260"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  pointerEvents: 'none',
                }}
              >
                <path
                  d="M0 0 L200 135 L400 0"
                  fill="rgba(236, 217, 198, 0.45)"
                  stroke="rgba(214, 178, 119, 0.45)"
                  strokeWidth="1.5"
                />
                <path
                  d="M0 260 L155 135 M400 260 L245 135"
                  stroke="rgba(214, 178, 119, 0.35)"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Wax Seal */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 5,
                  width: '54px',
                  height: '54px',
                  borderRadius: '999px',
                  background: 'radial-gradient(circle at 35% 35%, #e88ca3, #c95f7a)',
                  boxShadow: '0 6px 16px rgba(201, 95, 122, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff5f7',
                  fontSize: '1.35rem',
                  marginBottom: '0.9rem',
                  border: '2px solid rgba(255,255,255,0.45)',
                }}
              >
                ♡
              </div>

              <p
                className="font-hand"
                style={{
                  position: 'relative',
                  zIndex: 5,
                  fontSize: '1.65rem',
                  color: '#4a3630',
                  whiteSpace: 'pre-line',
                  lineHeight: 1.25,
                }}
              >
                {LOVE_LETTER.envelopeTitle}
              </p>

              <span
                style={{
                  position: 'relative',
                  zIndex: 5,
                  marginTop: '0.75rem',
                  fontSize: '0.8rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#9b7b6b',
                }}
              >
                Tap to open envelope
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="letter-paper"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              style={{
                background: '#fffdf9',
                border: '1px solid rgba(214, 178, 119, 0.42)',
                borderRadius: '14px',
                padding: 'clamp(1.75rem, 4.5vw, 3rem)',
                boxShadow: '0 24px 60px rgba(92, 64, 51, 0.14)',
                textAlign: 'left',
                position: 'relative',
              }}
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="font-hand"
                style={{
                  fontSize: '1.85rem',
                  color: '#b85f78',
                  marginBottom: '1rem',
                }}
              >
                {LOVE_LETTER.salutation}
              </motion.p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                {LOVE_LETTER.paragraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + idx * 0.14, duration: 0.5 }}
                    className="font-hand"
                    style={{
                      fontSize: 'clamp(1.32rem, 2.5vw, 1.52rem)',
                      lineHeight: 1.48,
                      color: '#3f322f',
                    }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 + LOVE_LETTER.paragraphs.length * 0.14 }}
                className="font-hand"
                style={{
                  fontSize: '1.65rem',
                  color: '#b85f78',
                  marginTop: '1.5rem',
                  whiteSpace: 'pre-line',
                  lineHeight: 1.35,
                }}
              >
                {LOVE_LETTER.signOff}
              </motion.p>

              <div style={{ marginTop: '1.75rem', textAlign: 'center' }}>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(214, 178, 119, 0.5)',
                    borderRadius: '999px',
                    padding: '0.5rem 1.25rem',
                    fontSize: '0.84rem',
                    color: '#7a6258',
                    cursor: 'pointer',
                  }}
                >
                  Fold letter back into envelope
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
