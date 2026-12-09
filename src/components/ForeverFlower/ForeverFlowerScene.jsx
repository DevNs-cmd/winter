import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ForeverFlowerCanvas from './ForeverFlowerCanvas';

const PETAL_MESSAGES = [
  "You're beautiful.",
  'My sunshine.',
  'My favourite girl.',
  'Stay happy, Babygurll.',
  'Sending you warmth.',
  'I adore you.',
];

const FLOWER_STORY = [
  'If I gave you a real flower, it would eventually wilt.',
  "Its petals would fall, its colours would fade, and one day it wouldn't look the same.",
  'But I wanted to give you something different.',
  'So I made you this little flower.',
  'You can come back to it, touch it, watch it bloom and keep it for as long as this little world exists.',
  "I know it's not a real flower that I can place in your hands, but I hope it reminds you that someone wanted to make something beautiful just to see you smile.",
  'And whenever you see it, remember:',
  "You're my favourite flower, Baby.",
  'And you deserve to bloom beautifully, always. ♡',
];

export default function ForeverFlowerScene({ onSnowBurst }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [introStep, setIntroStep] = useState(0);
  const [shouldStartBloom, setShouldStartBloom] = useState(false);
  const [isBloomed, setIsBloomed] = useState(false);
  const [replaySignal, setReplaySignal] = useState(0);
  const [activePetalMsg, setActivePetalMsg] = useState(null);
  const [secretOpen, setSecretOpen] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const t1 = setTimeout(() => setIntroStep(1), 250);
    const t2 = setTimeout(() => setIntroStep(2), 1150);
    const t3 = setTimeout(() => setIntroStep(3), 2350);
    const t4 = setTimeout(() => setShouldStartBloom(true), 3100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [inView]);

  const handlePetalTap = (petalIndex) => {
    setSecretOpen(false);
    setActivePetalMsg({
      text: PETAL_MESSAGES[petalIndex % PETAL_MESSAGES.length],
      key: Date.now(),
    });
  };

  const handleCenterTap = () => {
    setActivePetalMsg(null);
    setSecretOpen(true);
    onSnowBurst?.();
  };

  const handleReplay = () => {
    setIsBloomed(false);
    setActivePetalMsg(null);
    setSecretOpen(false);
    setReplaySignal((s) => s + 1);
  };

  return (
    <section
      ref={sectionRef}
      id="forever-flower-scene"
      style={{
        position: 'relative',
        minHeight: '100vh',
        padding: 'clamp(4.5rem, 8vw, 7rem) 1.25rem',
        background:
          'linear-gradient(180deg, #ebd5c3 0%, #f8eef2 22%, #fdf7ef 62%, #f4e8ee 88%, #ebd5c3 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Warm spotlight behind the flower */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '36%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(620px, 92vw)',
          height: '520px',
          background:
            'radial-gradient(circle, rgba(255, 228, 196, 0.55) 0%, rgba(246, 201, 212, 0.28) 45%, transparent 72%)',
          pointerEvents: 'none',
        }}
      />

      {/* Delicate background flowers in the snowy garden */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 180"
        style={{
          position: 'absolute',
          bottom: '4%',
          left: 0,
          right: 0,
          width: '100%',
          opacity: 0.45,
          pointerEvents: 'none',
        }}
      >
        {[120, 230, 960, 1075].map((x, idx) => (
          <g key={x} transform={`translate(${x}, ${115 + (idx % 2) * 14})`}>
            <line x1="0" y1="0" x2="0" y2="38" stroke="#7d9c89" strokeWidth="2.5" />
            <circle cx="0" cy="-4" r="9" fill="#f3b5c4" />
            <circle cx="-6" cy="2" r="6" fill="#f9d5df" />
            <circle cx="6" cy="2" r="6" fill="#f9d5df" />
            <circle cx="0" cy="0" r="3" fill="#f3e4c8" />
          </g>
        ))}
      </svg>

      <div style={{ maxWidth: '820px', margin: '0 auto', position: 'relative', zIndex: 10, textAlign: 'center' }}>
        <span
          style={{
            display: 'inline-block',
            fontSize: '0.78rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#8d6c78',
            marginBottom: '0.75rem',
          }}
        >
          The Forever Flower
        </span>

        {/* Staggered Introduction */}
        <div style={{ minHeight: '112px' }}>
          <AnimatePresence>
            {introStep >= 1 && (
              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-serif"
                style={{
                  fontSize: 'clamp(1.95rem, 4.5vw, 3.05rem)',
                  fontWeight: 600,
                  color: '#2c242b',
                }}
              >
                Baby, I have something for you...
              </motion.h2>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {introStep >= 2 && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-serif"
                style={{
                  fontSize: 'clamp(1.25rem, 2.8vw, 1.65rem)',
                  fontStyle: 'italic',
                  color: '#7a5260',
                  marginTop: '0.45rem',
                }}
              >
                I wanted to give you a flower.
              </motion.p>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {introStep >= 3 && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  fontSize: '1.02rem',
                  color: '#8f5e6e',
                  fontWeight: 500,
                  marginTop: '0.35rem',
                }}
              >
                But not just any flower.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Dedicated Interactive 3D Flower Stage */}
        <div
          style={{
            position: 'relative',
            margin: '1.25rem auto 0',
            maxWidth: '580px',
            borderRadius: '32px',
            background:
              'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.72) 0%, rgba(250,238,242,0.52) 70%, rgba(255,255,255,0.35) 100%)',
            border: '1px solid rgba(214, 178, 119, 0.35)',
            boxShadow: '0 24px 60px rgba(132, 82, 98, 0.12)',
            overflow: 'hidden',
          }}
        >
          <ForeverFlowerCanvas
            shouldStart={shouldStartBloom}
            replaySignal={replaySignal}
            onBloomComplete={() => setIsBloomed(true)}
            onPetalTap={handlePetalTap}
            onCenterTap={handleCenterTap}
            onDoubleTapGlow={onSnowBurst}
          />

          {/* Individual Petal Message Pill */}
          <AnimatePresence>
            {activePetalMsg && (
              <motion.div
                key={activePetalMsg.key}
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6 }}
                className="font-hand"
                style={{
                  position: 'absolute',
                  top: '1.1rem',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'rgba(255, 253, 249, 0.94)',
                  border: '1px solid #f2a7ba',
                  borderRadius: '999px',
                  padding: '0.45rem 1.25rem',
                  fontSize: '1.35rem',
                  color: '#9e3f5b',
                  boxShadow: '0 10px 26px rgba(44, 36, 43, 0.12)',
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {activePetalMsg.text} ♡
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle interaction hint once bloomed */}
          {isBloomed && (
            <div
              style={{
                padding: '0 1rem 0.9rem',
                fontSize: '0.78rem',
                color: '#826b75',
              }}
            >
              Drag to turn • Touch a petal or tap the center • Double-tap to glow
            </div>
          )}
        </div>

        {/* Secret Petal Card (when tapping the flower center) */}
        <AnimatePresence>
          {secretOpen && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              style={{
                maxWidth: '520px',
                margin: '1.35rem auto 0',
                background: '#fffdf9',
                border: '1px solid #d6b277',
                borderRadius: '20px',
                padding: '1.35rem 1.5rem',
                boxShadow: '0 16px 38px rgba(44, 36, 43, 0.1)',
              }}
            >
              <p className="font-serif" style={{ fontSize: '1.35rem', fontStyle: 'italic', color: '#9e3f5b' }}>
                One little secret, Princess...
              </p>
              <p style={{ marginTop: '0.55rem', color: '#56474d', lineHeight: 1.7, fontSize: '0.98rem' }}>
                I wish I could give you a fresh flower every day, but until I can, here's one that will always be waiting for you whenever you visit.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Post-Bloom Message */}
        <AnimatePresence>
          {isBloomed && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{ maxWidth: '620px', margin: '2.25rem auto 0' }}
            >
              <h3
                className="font-serif"
                style={{
                  fontSize: 'clamp(1.75rem, 3.8vw, 2.45rem)',
                  fontWeight: 600,
                  color: '#9e3f5b',
                  marginBottom: '1.25rem',
                }}
              >
                Rishika, this one's for you. ♡
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {FLOWER_STORY.map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.16, duration: 0.55 }}
                    style={{
                      fontSize: 'clamp(0.98rem, 2vw, 1.08rem)',
                      lineHeight: 1.72,
                      color: i >= FLOWER_STORY.length - 2 ? '#8c3f56' : '#56484e',
                      fontWeight: i >= FLOWER_STORY.length - 2 ? 500 : 400,
                    }}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              <div style={{ marginTop: '1.75rem' }}>
                <button
                  type="button"
                  onClick={handleReplay}
                  style={{
                    background: 'rgba(255, 255, 255, 0.78)',
                    border: '1px solid rgba(214, 178, 119, 0.55)',
                    borderRadius: '999px',
                    padding: '0.55rem 1.35rem',
                    fontSize: '0.86rem',
                    color: '#6b555f',
                    cursor: 'pointer',
                  }}
                >
                  Watch it bloom again ✿
                </button>
              </div>

              <div style={{ marginTop: '2.1rem' }}>
                <p className="font-hand" style={{ fontSize: '1.6rem', color: '#5c4033' }}>
                  A little flower, made with a lot of love.
                </p>
                <p className="font-serif" style={{ fontSize: '1.1rem', fontStyle: 'italic', color: '#9e3f5b', marginTop: '0.25rem' }}>
                  Forever your flower, Rishika. ♡
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
