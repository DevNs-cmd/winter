import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

export default function OpeningScene({ onEnter, onSurprise, hasEntered }) {
  const containerRef = useRef(null);
  const cottageRef = useRef(null);
  const doorRef = useRef(null);
  const lightSpillRef = useRef(null);
  const [step, setStep] = useState(0);
  const [isEntering, setIsEntering] = useState(false);
  const [treeNoteOpen, setTreeNoteOpen] = useState(false);
  const [buddyWave, setBuddyWave] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 450);
    const t2 = setTimeout(() => setStep(2), 1450);
    const t3 = setTimeout(() => setStep(3), 2450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const handleEnterClick = () => {
    if (isEntering) return;
    setIsEntering(true);

    const tl = gsap.timeline({
      onComplete: () => {
        onEnter();
      },
    });

    tl.to(doorRef.current, {
      scaleX: 0.18,
      transformOrigin: 'left center',
      duration: 0.7,
      ease: 'power2.inOut',
    })
      .to(
        lightSpillRef.current,
        {
          opacity: 1,
          scale: 2.6,
          duration: 1.05,
          ease: 'power2.out',
        },
        '-=0.35'
      )
      .to(
        cottageRef.current,
        {
          scale: 1.32,
          y: -18,
          duration: 1.1,
          ease: 'power2.inOut',
        },
        '-=0.95'
      );
  };

  if (hasEntered) return null;

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'clamp(1.5rem, 4vw, 3rem) 1.25rem 2.25rem',
        background:
          'linear-gradient(180deg, #d7e7f5 0%, #e7eef7 38%, #f8e9ee 72%, #fdf7ef 100%)',
      }}
    >
      {/* Warm golden light spill overlay for door transition */}
      <div
        ref={lightSpillRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0,
          zIndex: 60,
          background:
            'radial-gradient(circle at 50% 56%, rgba(255, 226, 168, 0.96) 0%, rgba(253, 247, 239, 0.98) 45%, #fdf7ef 85%)',
        }}
      />

      {/* Subtle header badge */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        style={{
          zIndex: 10,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.45rem 1.1rem',
          borderRadius: '999px',
          background: 'rgba(255, 255, 255, 0.62)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(214, 178, 119, 0.35)',
          fontSize: '0.78rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#6e5662',
        }}
      >
        <span style={{ color: '#d97c93' }}>❄</span>
        <span>A Little Winter, A Lot of Love</span>
        <span style={{ color: '#d6b277' }}>♡</span>
      </motion.div>

      {/* Main romantic text */}
      <div
        style={{
          position: 'relative',
          zIndex: 12,
          textAlign: 'center',
          maxWidth: '640px',
          marginTop: '0.75rem',
        }}
      >
        <AnimatePresence>
          {step >= 1 && (
            <motion.h1
              key="line1"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="font-serif"
              style={{
                fontSize: 'clamp(2.2rem, 5.5vw, 3.7rem)',
                fontWeight: 600,
                color: '#2c242b',
                lineHeight: 1.12,
                letterSpacing: '-0.01em',
              }}
            >
              Heyyy, Babygurllll...
            </motion.h1>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step >= 2 && (
            <motion.p
              key="line2"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              className="font-serif"
              style={{
                fontSize: 'clamp(1.35rem, 3.2vw, 1.95rem)',
                fontStyle: 'italic',
                color: '#8d5b6b',
                marginTop: '0.55rem',
              }}
            >
              Is my favourite cold girl here?
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step >= 3 && (
            <motion.p
              key="line3"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              style={{
                fontSize: 'clamp(0.95rem, 2vw, 1.08rem)',
                lineHeight: 1.7,
                color: '#5a4d57',
                marginTop: '1rem',
                whiteSpace: 'pre-line',
              }}
            >
              {'I made a little place for you.\nNo matter how cold the world gets,\nyou\'ll always have somewhere warm here.'}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Illustrated Winter Cottage & Garden */}
      <div
        ref={cottageRef}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '860px',
          margin: '0.5rem auto 0',
          zIndex: 8,
        }}
      >
        <svg
          viewBox="0 0 800 390"
          style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
          aria-label="Cozy snow-covered winter cottage"
        >
          <defs>
            <radialGradient id="windowGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#ffe5a3" />
              <stop offset="65%" stopColor="#f4a261" />
              <stop offset="100%" stopColor="#d97f3e" />
            </radialGradient>
            <radialGradient id="cottageAura" cx="50%" cy="60%" r="50%">
              <stop offset="0%" stopColor="rgba(244, 162, 97, 0.32)" />
              <stop offset="100%" stopColor="rgba(244, 162, 97, 0)" />
            </radialGradient>
          </defs>

          {/* Soft golden warmth aura around cottage */}
          <ellipse cx="400" cy="240" rx="260" ry="130" fill="url(#cottageAura)" />

          {/* Back snowy hills */}
          <path
            d="M0 320 Q 180 250 380 300 T 800 285 L 800 390 L 0 390 Z"
            fill="#eef4fa"
          />
          <path
            d="M0 340 Q 250 285 500 330 T 800 325 L 800 390 L 0 390 Z"
            fill="#fcfdff"
          />

          {/* Interactive Snowy Pine Tree (Hidden Surprise #1) */}
          <g
            onClick={() => {
              setTreeNoteOpen((v) => !v);
              onSurprise('snow-tree');
            }}
            style={{ cursor: 'pointer' }}
          >
            <rect x="128" y="275" width="14" height="38" rx="3" fill="#7d5d4f" />
            <polygon points="135,155 88,235 182,235" fill="#89a89d" />
            <polygon points="135,185 78,265 192,265" fill="#76968b" />
            <polygon points="135,215 70,290 200,290" fill="#67877c" />
            {/* Snow caps */}
            <path d="M135 155 L112 195 Q135 202 158 195 Z" fill="#fcfdff" />
            <path d="M104 218 Q135 230 166 218 L155 235 Q135 242 115 235 Z" fill="#fcfdff" />
            <circle cx="135" cy="150" r="4" fill="#f3e4c8" className="animate-twinkle" />
          </g>

          {/* Right Pine Tree */}
          <g>
            <rect x="646" y="280" width="12" height="32" rx="3" fill="#7d5d4f" />
            <polygon points="652,175 610,245 694,245" fill="#89a89d" />
            <polygon points="652,205 600,275 704,275" fill="#739388" />
            <path d="M652 175 L632 208 Q652 215 672 208 Z" fill="#fcfdff" />
          </g>

          {/* Chimney & gentle smoke */}
          <rect x="478" y="96" width="34" height="66" rx="4" fill="#b48a78" />
          <rect x="473" y="92" width="44" height="10" rx="4" fill="#fcfdff" />
          <circle cx="495" cy="76" r="9" fill="rgba(255,255,255,0.55)" className="animate-float-slow" />
          <circle cx="505" cy="56" r="12" fill="rgba(255,255,255,0.38)" className="animate-float-slow" />

          {/* Cottage Main Body */}
          <rect x="275" y="185" width="250" height="145" rx="10" fill="#f7ede2" stroke="#dcc6b2" strokeWidth="2" />

          {/* Roof + Snow Layer */}
          <polygon points="248,195 400,98 552,195" fill="#9c7a6b" />
          <path
            d="M242 195 Q400 88 558 195 Q540 206 520 196 Q480 205 445 194 Q400 206 355 194 Q315 204 280 196 Q258 204 242 195 Z"
            fill="#fcfdff"
          />

          {/* Fairy lights under roof */}
          {[278, 308, 338, 368, 398, 428, 458, 488, 518].map((x, idx) => (
            <circle
              key={x}
              cx={x}
              cy={198 + (idx % 2) * 5}
              r="3.8"
              fill={idx % 2 === 0 ? '#ffd685' : '#f6c9d4'}
              className="animate-twinkle"
              style={{ animationDelay: `${idx * 0.25}s` }}
            />
          ))}

          {/* Left Frosted Glowing Window */}
          <g>
            <rect x="302" y="220" width="52" height="58" rx="8" fill="url(#windowGlow)" stroke="#8c6756" strokeWidth="3.5" />
            <line x1="328" y1="220" x2="328" y2="278" stroke="#8c6756" strokeWidth="2.5" />
            <line x1="302" y1="249" x2="354" y2="249" stroke="#8c6756" strokeWidth="2.5" />
          </g>

          {/* Right Frosted Glowing Window */}
          <g>
            <rect x="446" y="220" width="52" height="58" rx="8" fill="url(#windowGlow)" stroke="#8c6756" strokeWidth="3.5" />
            <line x1="472" y1="220" x2="472" y2="278" stroke="#8c6756" strokeWidth="2.5" />
            <line x1="446" y1="249" x2="498" y2="249" stroke="#8c6756" strokeWidth="2.5" />
          </g>

          {/* Cottage Door Frame (Warm glow behind door) */}
          <rect x="376" y="236" width="48" height="94" rx="22" fill="#ffe6a7" />
          {/* Door */}
          <g ref={doorRef}>
            <rect x="376" y="236" width="48" height="94" rx="22" fill="#a87664" stroke="#7d5445" strokeWidth="2.5" />
            <circle cx="414" cy="286" r="3.5" fill="#f3e4c8" />
            {/* Little heart wreath on door */}
            <path
              d="M400 264 C397 260, 391 262, 393 267 C395 271, 400 274, 400 274 C400 274, 405 271, 407 267 C409 262, 403 260, 400 264 Z"
              fill="#f6c9d4"
            />
          </g>

          {/* Adorable Animated Snow Creature (Hidden Surprise #2) */}
          <g
            transform="translate(568, 250)"
            onClick={() => {
              setBuddyWave(true);
              onSurprise('snow-creature');
              setTimeout(() => setBuddyWave(false), 1800);
            }}
            onMouseEnter={() => setBuddyWave(true)}
            onMouseLeave={() => setBuddyWave(false)}
            style={{ cursor: 'pointer' }}
          >
            {/* Body */}
            <ellipse cx="32" cy="56" rx="24" ry="22" fill="#ffffff" stroke="#d5e4f0" strokeWidth="2" />
            {/* Head */}
            <circle cx="32" cy="26" r="18" fill="#ffffff" stroke="#d5e4f0" strokeWidth="2" />
            {/* Earmuffs */}
            <circle cx="14" cy="25" r="5.5" fill="#f2a7ba" />
            <circle cx="50" cy="25" r="5.5" fill="#f2a7ba" />
            <path d="M15 20 Q32 4 49 20" fill="none" stroke="#d6b277" strokeWidth="2.5" />
            {/* Eyes & rosy cheeks */}
            <circle cx="26" cy="24" r="2.2" fill="#2c242b" />
            <circle cx="38" cy="24" r="2.2" fill="#2c242b" />
            <circle cx="21" cy="29" r="3" fill="#f6c9d4" opacity="0.8" />
            <circle cx="43" cy="29" r="3" fill="#f6c9d4" opacity="0.8" />
            {/* Smile */}
            <path d="M28 30 Q32 34 36 30" fill="none" stroke="#2c242b" strokeWidth="1.6" strokeLinecap="round" />
            {/* Blush Scarf */}
            <rect x="18" y="39" width="28" height="7" rx="3.5" fill="#e894aa" />
            <rect x="36" y="42" width="7" height="16" rx="3" fill="#e894aa" />
            {/* Waving Arm */}
            <motion.line
              x1="52"
              y1="50"
              x2="68"
              y2="35"
              stroke="#7d5d4f"
              strokeWidth="3"
              strokeLinecap="round"
              animate={{
                rotate: buddyWave ? [0, -24, 16, -22, 0] : [0, -10, 0, -10, 0],
              }}
              transition={{ duration: buddyWave ? 0.9 : 2.4, repeat: Infinity }}
              style={{ transformOrigin: '52px 50px' }}
            />
            <line x1="12" y1="52" x2="-2" y2="62" stroke="#7d5d4f" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Pink snow-dusted flowers in foreground */}
          {[
            { x: 208, y: 332 },
            { x: 226, y: 338 },
            { x: 528, y: 336 },
            { x: 546, y: 330 },
          ].map((fl, i) => (
            <g key={i} transform={`translate(${fl.x}, ${fl.y})`}>
              <line x1="0" y1="0" x2="0" y2="16" stroke="#7d9d8c" strokeWidth="2" />
              <circle cx="0" cy="-2" r="6" fill="#f4b6c6" />
              <circle cx="-4" cy="1" r="4.5" fill="#f9d5df" />
              <circle cx="4" cy="1" r="4.5" fill="#f9d5df" />
              <circle cx="0" cy="0" r="2.2" fill="#f3e4c8" />
            </g>
          ))}
        </svg>

        {/* Secret note popover behind snow tree */}
        <AnimatePresence>
          {treeNoteOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="font-hand"
              style={{
                position: 'absolute',
                left: 'clamp(1rem, 10%, 5rem)',
                top: '38%',
                background: '#fdf7ef',
                border: '1px solid #d6b277',
                borderRadius: '14px',
                padding: '0.7rem 1rem',
                boxShadow: '0 10px 28px rgba(44,36,43,0.12)',
                fontSize: '1.15rem',
                color: '#5c4033',
                maxWidth: '210px',
                zIndex: 20,
              }}
            >
              Psst! Even the pine tree knows I’m crazy about you, Baby. ♡
            </motion.div>
          )}
        </AnimatePresence>

        {/* Speech bubble from snow buddy when clicked/hovered */}
        <AnimatePresence>
          {buddyWave && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="font-hand"
              style={{
                position: 'absolute',
                right: 'clamp(0.5rem, 8%, 4rem)',
                top: '44%',
                background: 'rgba(255,255,255,0.92)',
                border: '1px solid #f6c9d4',
                borderRadius: '14px',
                padding: '0.45rem 0.85rem',
                fontSize: '1.1rem',
                color: '#6e5662',
                boxShadow: '0 8px 20px rgba(44,36,43,0.08)',
              }}
            >
              Hiii Rishikaaa! Go inside, it’s warm! ❄
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Enter Cottage CTA */}
      <AnimatePresence>
        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            style={{ zIndex: 15, textAlign: 'center' }}
          >
            <motion.button
              type="button"
              onClick={handleEnterClick}
              whileHover={{ scale: 1.04, boxShadow: '0 14px 36px rgba(217, 124, 147, 0.35)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'linear-gradient(135deg, #f3b5c4 0%, #e598ad 55%, #d6b277 100%)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.65)',
                borderRadius: '999px',
                padding: '0.95rem 2.25rem',
                fontSize: '1.05rem',
                fontWeight: 500,
                letterSpacing: '0.02em',
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(217, 124, 147, 0.28)',
              }}
            >
              Come inside, Princess ♡
            </motion.button>
            <p
              style={{
                marginTop: '0.6rem',
                fontSize: '0.78rem',
                color: '#7f6e78',
              }}
            >
              (Sound will softly play once you step inside)
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
