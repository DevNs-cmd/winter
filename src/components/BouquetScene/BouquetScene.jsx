import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Bouquet3DCanvas from './Bouquet3DCanvas';

const FLOWER_MESSAGES = {
  purple: 'My pretty Princess.',
  lavender: 'My little Apsaraaaa.',
  white: 'Stay happy, Sunshine.',
  ribbon: 'A little bow for my Babygurll.',
  center: 'I picked every little flower thinking of you.',
  pinkTulip: 'Picked this just to see you smile, Baby.',
  hiddenNote: 'Hidden bouquet note: You deserve flowers on ordinary days too. ♡',
};

const BOUQUET_PARAGRAPHS = [
  'If I gave you a real bouquet, its flowers would eventually wilt, its petals would fall, and its beauty would slowly fade.',
  'But I wanted to make you something you could always come back to.',
  'A little bouquet, made with love, just for you.',
  'You can watch it bloom, touch its little petals and revisit it whenever you want.',
  "I know it isn't the same as me standing in front of you with flowers in my hands.",
  "But until I can do that, here's a little reminder that you deserve flowers, happiness and all the beautiful things in the world.",
  'I hope I get to give you a thousand real bouquets too, Baby.',
  'I love seeing you happy. ♡',
];

export default function BouquetScene({ onSnowBurst }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [introStep, setIntroStep] = useState(0);
  const [shouldStart, setShouldStart] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [replaySignal, setReplaySignal] = useState(0);
  const [activeNote, setActiveNote] = useState(null);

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
    const t2 = setTimeout(() => setIntroStep(2), 1300);
    const t3 = setTimeout(() => setShouldStart(true), 2900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [inView]);

  const handleFlowerTap = (type) => {
    const msg = FLOWER_MESSAGES[type] || FLOWER_MESSAGES.center;
    setActiveNote({ text: msg, key: Date.now() });
  };

  const handleReplay = () => {
    setIsComplete(false);
    setActiveNote(null);
    setReplaySignal((s) => s + 1);
  };

  return (
    <section
      ref={sectionRef}
      id="bouquet-scene"
      style={{
        position: 'relative',
        minHeight: '100vh',
        padding: 'clamp(4.5rem, 8vw, 7rem) 1.25rem',
        background:
          'linear-gradient(180deg, #ebd5c3 0%, #f9eef2 24%, #fdf7ef 62%, #f5e9ee 90%, #ebd5c3 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Soft warm spotlight behind the bouquet */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '38%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(640px, 94vw)',
          height: '540px',
          background:
            'radial-gradient(circle, rgba(255, 240, 235, 0.85) 0%, rgba(246, 201, 212, 0.28) 48%, transparent 74%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '840px', margin: '0 auto', position: 'relative', zIndex: 10, textAlign: 'center' }}>
        <span
          style={{
            display: 'inline-block',
            fontSize: '0.78rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#8d6c78',
            marginBottom: '0.7rem',
          }}
        >
          A Bouquet Made With Love
        </span>

        {/* 4. The Romantic Reveal Intro */}
        <div style={{ minHeight: '124px' }}>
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
                Baby, close your eyes for a second...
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
                  fontSize: 'clamp(1.18rem, 2.6vw, 1.5rem)',
                  fontStyle: 'italic',
                  color: '#7a5260',
                  marginTop: '0.55rem',
                  lineHeight: 1.55,
                  whiteSpace: 'pre-line',
                }}
              >
                {"I wish I could be there right now,\nstanding in front of you,\nholding something pretty."}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Interactive 3D Bouquet Stage */}
        <div
          style={{
            position: 'relative',
            margin: '1.25rem auto 0',
            maxWidth: '600px',
            borderRadius: '30px',
            background:
              'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.78) 0%, rgba(251,239,243,0.52) 72%, rgba(255,255,255,0.35) 100%)',
            border: '1px solid rgba(214, 178, 119, 0.35)',
            boxShadow: '0 24px 60px rgba(132, 82, 98, 0.12)',
            overflow: 'hidden',
          }}
        >
          <Bouquet3DCanvas
            shouldStart={shouldStart}
            replaySignal={replaySignal}
            onAssemblyComplete={() => {
              setIsComplete(true);
              onSnowBurst?.();
            }}
            onFlowerTap={handleFlowerTap}
            onDoubleTapSparkle={onSnowBurst}
          />

          {/* Small Hidden Note tucked inside the bouquet */}
          {isComplete && (
            <button
              type="button"
              onClick={() => handleFlowerTap('hiddenNote')}
              title="A tiny note tucked inside the wrapping"
              style={{
                position: 'absolute',
                bottom: '44px',
                right: '18px',
                background: '#fffdf9',
                border: '1px solid #d6b277',
                borderRadius: '10px',
                padding: '0.32rem 0.65rem',
                fontSize: '0.75rem',
                color: '#7a5260',
                cursor: 'pointer',
                boxShadow: '0 6px 14px rgba(44,36,43,0.1)',
                transform: 'rotate(4deg)',
              }}
            >
              💌 Little Note
            </button>
          )}

          {/* Single-Discovery Floating Message Pill */}
          <AnimatePresence>
            {activeNote && (
              <motion.div
                key={activeNote.key}
                initial={{ opacity: 0, y: 10, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                className="font-hand"
                style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'rgba(255, 253, 249, 0.95)',
                  border: '1px solid #f2a7ba',
                  borderRadius: '999px',
                  padding: '0.45rem 1.25rem',
                  fontSize: '1.35rem',
                  color: '#9e3f5b',
                  boxShadow: '0 10px 26px rgba(44, 36, 43, 0.12)',
                  pointerEvents: 'none',
                  maxWidth: '90%',
                  textAlign: 'center',
                }}
              >
                {activeNote.text}
              </motion.div>
            )}
          </AnimatePresence>

          {isComplete && (
            <div style={{ padding: '0 1rem 0.9rem', fontSize: '0.78rem', color: '#826b75' }}>
              Drag to turn • Touch a tulip, lavender, white flower, or bow • Double-tap to sparkle
            </div>
          )}
        </div>

        {/* Post-Assembly Message */}
        <AnimatePresence>
          {isComplete && (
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
                For my prettiest girl, Rishika. ♡
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {BOUQUET_PARAGRAPHS.map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.14, duration: 0.55 }}
                    style={{
                      fontSize: 'clamp(0.98rem, 2vw, 1.08rem)',
                      lineHeight: 1.72,
                      color: i === BOUQUET_PARAGRAPHS.length - 1 ? '#8c3f56' : '#56484e',
                      fontWeight: i === BOUQUET_PARAGRAPHS.length - 1 ? 500 : 400,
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
                    background: 'rgba(255, 255, 255, 0.84)',
                    border: '1px solid rgba(214, 178, 119, 0.55)',
                    borderRadius: '999px',
                    padding: '0.6rem 1.45rem',
                    fontSize: '0.88rem',
                    color: '#6b555f',
                    cursor: 'pointer',
                  }}
                >
                  Make my bouquet bloom again.
                </button>
              </div>

              <div style={{ marginTop: '2.1rem' }}>
                <p className="font-hand" style={{ fontSize: '1.65rem', color: '#5c4033' }}>
                  A bouquet that will always be waiting for you.
                </p>
                <p className="font-serif" style={{ fontSize: '1.12rem', fontStyle: 'italic', color: '#9e3f5b', marginTop: '0.25rem' }}>
                  Made with all my love, my Baby. ♡
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
