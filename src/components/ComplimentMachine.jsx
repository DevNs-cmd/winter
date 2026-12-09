import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPLIMENTS } from '../data/content';

function shuffleIndices(length) {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function ComplimentMachine({ onSurprise }) {
  const [deck, setDeck] = useState(() => shuffleIndices(COMPLIMENTS.length));
  const [pointer, setPointer] = useState(-1);
  const [dispenseKey, setDispenseKey] = useState(0);
  const [giftOpen, setGiftOpen] = useState(false);

  const currentCompliment = useMemo(() => {
    if (pointer < 0) return null;
    return COMPLIMENTS[deck[pointer]];
  }, [deck, pointer]);

  const handleDispense = () => {
    setDispenseKey((k) => k + 1);
    if (pointer + 1 >= deck.length) {
      const nextDeck = shuffleIndices(COMPLIMENTS.length);
      setDeck(nextDeck);
      setPointer(0);
    } else {
      setPointer((p) => p + 1);
    }
  };

  return (
    <section
      id="compliment-scene"
      style={{
        position: 'relative',
        padding: 'clamp(4.5rem, 8vw, 7rem) 1.25rem',
        background:
          'linear-gradient(180deg, #efe0d3 0%, #f9ebf0 45%, #fdf7ef 100%)',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 10 }}>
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
          Little Reminders
        </span>

        <h2
          className="font-serif"
          style={{
            fontSize: 'clamp(2rem, 4.6vw, 3.15rem)',
            fontWeight: 600,
            color: '#2c242b',
            lineHeight: 1.18,
          }}
        >
          Things I hope you never forget about yourself.
        </h2>

        <p style={{ marginTop: '0.75rem', color: '#635761', fontSize: '0.98rem' }}>
          Press the button whenever you need a small reminder, Cutue.
        </p>

        {/* Blush Pink & Champagne Gold Compliment Dispenser */}
        <div
          style={{
            position: 'relative',
            maxWidth: '420px',
            margin: '2.5rem auto 0',
          }}
        >
          <div
            style={{
              background: 'linear-gradient(160deg, #f9d5df 0%, #f1b6c6 55%, #e89eb3 100%)',
              borderRadius: '32px 32px 24px 24px',
              padding: '1.65rem 1.5rem 1.85rem',
              border: '2px solid rgba(255, 255, 255, 0.78)',
              boxShadow: '0 26px 56px rgba(177, 102, 123, 0.22)',
            }}
          >
            {/* Top Champagne Arch */}
            <div
              style={{
                display: 'inline-block',
                padding: '0.35rem 1.1rem',
                borderRadius: '999px',
                background: 'rgba(255, 250, 244, 0.88)',
                border: '1px solid #d6b277',
                fontSize: '0.76rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#8c654d',
                marginBottom: '1rem',
              }}
            >
              Love Note Dispenser ♡
            </div>

            {/* Glass Window with floating folded notes */}
            <div
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(253,247,239,0.92) 100%)',
                borderRadius: '20px',
                border: '2px solid rgba(214, 178, 119, 0.45)',
                minHeight: '168px',
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: 'inset 0 4px 16px rgba(177, 102, 123, 0.08)',
              }}
            >
              {/* Decorative mini envelopes inside */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  bottom: '8px',
                  left: '14px',
                  right: '14px',
                  display: 'flex',
                  justifyContent: 'space-around',
                  opacity: 0.28,
                  pointerEvents: 'none',
                }}
              >
                {['#f6c9d4', '#e8e1f5', '#f3e4c8', '#dceaf5'].map((c, i) => (
                  <div
                    key={i}
                    style={{
                      width: '32px',
                      height: '20px',
                      background: c,
                      borderRadius: '4px',
                      transform: `rotate(${(i - 1.5) * 8}deg)`,
                    }}
                  />
                ))}
              </div>

              <AnimatePresence mode="wait">
                {currentCompliment ? (
                  <motion.div
                    key={dispenseKey}
                    initial={{ opacity: 0, y: -24, scale: 0.88, rotate: -2 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, y: 16, scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 210, damping: 18 }}
                    style={{
                      background: '#fffdf9',
                      border: '1px solid rgba(214, 178, 119, 0.5)',
                      borderRadius: '14px',
                      padding: '1.1rem 1.25rem',
                      boxShadow: '0 10px 24px rgba(44, 36, 43, 0.08)',
                      width: '100%',
                      position: 'relative',
                      zIndex: 5,
                    }}
                  >
                    <p
                      className="font-hand"
                      style={{
                        fontSize: 'clamp(1.4rem, 3vw, 1.65rem)',
                        color: '#2c242b',
                        lineHeight: 1.32,
                      }}
                    >
                      “{currentCompliment}”
                    </p>
                  </motion.div>
                ) : (
                  <motion.p
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="font-hand"
                    style={{ fontSize: '1.4rem', color: '#8d6c78' }}
                  >
                    Tap below for your first little note ♡
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Tactile Dispense Button */}
            <div style={{ marginTop: '1.35rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem' }}>
              <motion.button
                type="button"
                onClick={handleDispense}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95, y: 2 }}
                style={{
                  background: 'linear-gradient(135deg, #fffdf9 0%, #f3e4c8 100%)',
                  color: '#5c4033',
                  border: '1px solid #d6b277',
                  borderRadius: '999px',
                  padding: '0.85rem 2rem',
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(92, 64, 51, 0.14)',
                }}
              >
                Dispense a little love ♡
              </motion.button>

              {pointer >= 0 && (
                <span style={{ fontSize: '0.78rem', color: '#6e4954', fontWeight: 500 }}>
                  Note {pointer + 1} of {COMPLIMENTS.length}
                </span>
              )}
            </div>
          </div>

          {/* Hidden Surprise #4: Tiny Gift Box beside the machine */}
          <motion.button
            type="button"
            aria-label="Open tiny gift box"
            onClick={() => {
              setGiftOpen((v) => !v);
              onSurprise('gift-box');
            }}
            whileHover={{ scale: 1.1, rotate: -4 }}
            whileTap={{ scale: 0.94 }}
            style={{
              position: 'absolute',
              right: '-14px',
              bottom: '-12px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
            }}
            title="A tiny gift"
          >
            <svg width="56" height="56" viewBox="0 0 60 60">
              <rect x="10" y="24" width="40" height="28" rx="5" fill="#fdf7ef" stroke="#d6b277" strokeWidth="2" />
              <rect x="27" y="24" width="6" height="28" fill="#f2a7ba" />
              <g
                style={{
                  transform: giftOpen ? 'translateY(-6px) rotate(-8deg)' : 'none',
                  transformOrigin: '30px 24px',
                  transition: 'transform 0.35s ease',
                }}
              >
                <rect x="7" y="17" width="46" height="9" rx="4" fill="#fffaf3" stroke="#d6b277" strokeWidth="2" />
                <path d="M30 17 C22 8, 16 14, 24 17 Z" fill="#f2a7ba" />
                <path d="M30 17 C38 8, 44 14, 36 17 Z" fill="#f2a7ba" />
              </g>
            </svg>
          </motion.button>

          <AnimatePresence>
            {giftOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                className="font-hand"
                style={{
                  marginTop: '1rem',
                  display: 'inline-block',
                  background: '#fffdf9',
                  border: '1px solid #f2a7ba',
                  borderRadius: '14px',
                  padding: '0.65rem 1.15rem',
                  fontSize: '1.22rem',
                  color: '#8d4c5f',
                  boxShadow: '0 10px 25px rgba(44,36,43,0.08)',
                }}
              >
                Surprise! Sending 1,000 forehead kisses straight to your inbox, Princess ♡
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
