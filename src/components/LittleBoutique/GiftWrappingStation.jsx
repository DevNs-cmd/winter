import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WRAPPING_OPTIONS } from './boutiqueData';

export default function GiftWrappingStation({ onSnowBurst }) {
  const [box, setBox] = useState(WRAPPING_OPTIONS.boxes[0]);
  const [paper, setPaper] = useState(WRAPPING_OPTIONS.papers[0]);
  const [ribbon, setRibbon] = useState(WRAPPING_OPTIONS.ribbons[0]);
  const [bow, setBow] = useState(WRAPPING_OPTIONS.bows[0]);
  const [card, setCard] = useState(WRAPPING_OPTIONS.cards[0]);
  const [wrapStage, setWrapStage] = useState('idle'); // idle | wrapping | wrapped | opened

  const handleWrap = () => {
    setWrapStage('wrapping');
    setTimeout(() => {
      setWrapStage('wrapped');
      onSnowBurst?.();
    }, 1100);
  };

  const handleOpen = () => {
    setWrapStage('opened');
    onSnowBurst?.();
  };

  return (
    <div
      style={{
        background: 'rgba(255, 253, 249, 0.88)',
        border: '1px solid rgba(214, 178, 119, 0.45)',
        borderRadius: '24px',
        padding: 'clamp(1.25rem, 3vw, 2rem)',
        boxShadow: '0 18px 42px rgba(92, 64, 51, 0.1)',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <h3 className="font-serif" style={{ fontSize: '1.75rem', color: '#2c242b' }}>
          The Custom Gift-Wrapping Station
        </h3>
        <p style={{ fontSize: '0.9rem', color: '#6e5c64', marginTop: '0.25rem' }}>
          Pick your box, paper, ribbon, bow, and card — and watch it wrap just for you.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))',
          gap: '1.5rem',
          alignItems: 'center',
        }}
      >
        {/* Left: Animated Gift Preview */}
        <div
          style={{
            background: 'linear-gradient(180deg, #fbf4eb 0%, #f5e6ea 100%)',
            borderRadius: '18px',
            padding: '1.75rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '250px',
            position: 'relative',
          }}
        >
          <motion.div
            animate={
              wrapStage === 'wrapping'
                ? { scale: [1, 1.08, 0.96, 1.03, 1], rotate: [0, -3, 3, 0] }
                : wrapStage === 'opened'
                  ? { y: -6 }
                  : {}
            }
            transition={{ duration: 0.9 }}
            style={{ position: 'relative', width: '140px', height: '140px' }}
          >
            <svg viewBox="0 0 140 140" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
              {/* Box Body */}
              <rect
                x="25"
                y="52"
                width="90"
                height="66"
                rx="8"
                fill={wrapStage === 'idle' ? box.color : paper.color}
                stroke="#d6b277"
                strokeWidth="2"
              />
              {/* Vertical Ribbon */}
              {(wrapStage === 'wrapped' || wrapStage === 'wrapping') && (
                <rect x="62" y="52" width="16" height="66" fill={ribbon.color} />
              )}
              {/* Box Lid */}
              <motion.g
                animate={wrapStage === 'opened' ? { y: -22, rotate: -14 } : { y: 0, rotate: 0 }}
                style={{ transformOrigin: '25px 52px' }}
              >
                <rect
                  x="20"
                  y="38"
                  width="100"
                  height="18"
                  rx="5"
                  fill={wrapStage === 'idle' ? box.color : paper.color}
                  stroke="#d6b277"
                  strokeWidth="2"
                />
                {(wrapStage === 'wrapped' || wrapStage === 'wrapping') && (
                  <>
                    <rect x="62" y="38" width="16" height="18" fill={ribbon.color} />
                    {/* Bow */}
                    <path d="M70 38 C52 20, 42 32, 60 38 Z" fill={ribbon.color} />
                    <path d="M70 38 C88 20, 98 32, 80 38 Z" fill={ribbon.color} />
                    <circle cx="70" cy="37" r="5" fill={bow.id === 'pearl' ? '#fffdf9' : '#d6b277'} />
                  </>
                )}
              </motion.g>
            </svg>
          </motion.div>

          <AnimatePresence mode="wait">
            {wrapStage === 'wrapped' && (
              <motion.p
                key="wrapped-msg"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-hand"
                style={{ fontSize: '1.35rem', color: '#8c4b5f', marginTop: '0.5rem', textAlign: 'center' }}
              >
                One little gift, wrapped with lots of love.
              </motion.p>
            )}

            {wrapStage === 'opened' && (
              <motion.div
                key="opened-msg"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  marginTop: '0.6rem',
                  background: '#fffdf9',
                  border: '1px solid #d6b277',
                  borderRadius: '12px',
                  padding: '0.75rem 1rem',
                  textAlign: 'center',
                }}
              >
                <p className="font-hand" style={{ fontSize: '1.3rem', color: '#2c242b' }}>
                  “{card}”
                </p>
                <p style={{ fontSize: '0.78rem', color: '#8d6c78', marginTop: '0.25rem' }}>
                  {bow.label} • Sealed with a kiss ♡
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {wrapStage !== 'wrapped' && wrapStage !== 'opened' ? (
              <button
                type="button"
                onClick={handleWrap}
                disabled={wrapStage === 'wrapping'}
                style={{
                  background: 'linear-gradient(135deg, #f3b5c4, #d97c93)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '0.65rem 1.5rem',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {wrapStage === 'wrapping' ? 'Wrapping with love...' : 'Wrap my gift ♡'}
              </button>
            ) : (
              <>
                {wrapStage === 'wrapped' && (
                  <button
                    type="button"
                    onClick={handleOpen}
                    style={{
                      background: 'linear-gradient(135deg, #d6b277, #b98b4e)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '999px',
                      padding: '0.65rem 1.5rem',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Open gift ♡
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setWrapStage('idle')}
                  style={{
                    background: '#fff',
                    color: '#635761',
                    border: '1px solid #dcc8b6',
                    borderRadius: '999px',
                    padding: '0.6rem 1.1rem',
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                  }}
                >
                  Wrap another
                </button>
              </>
            )}
          </div>
        </div>

        {/* Right: Tactile Selectors */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', textAlign: 'left' }}>
          {[
            { label: '1. Gift Box', list: WRAPPING_OPTIONS.boxes, current: box, setter: setBox },
            { label: '2. Wrapping Paper', list: WRAPPING_OPTIONS.papers, current: paper, setter: setPaper },
            { label: '3. Satin Ribbon', list: WRAPPING_OPTIONS.ribbons, current: ribbon, setter: setRibbon },
            { label: '4. Decorative Bow', list: WRAPPING_OPTIONS.bows, current: bow, setter: setBow },
          ].map((group) => (
            <div key={group.label}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#6e5c64', display: 'block', marginBottom: '0.35rem' }}>
                {group.label}
              </span>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {group.list.map((opt) => {
                  const active = group.current.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        group.setter(opt);
                        if (wrapStage !== 'idle') setWrapStage('idle');
                      }}
                      style={{
                        border: active ? '1.5px solid #d97c93' : '1px solid #e5d8dc',
                        background: active ? '#fdf0f3' : '#fff',
                        borderRadius: '999px',
                        padding: '0.35rem 0.75rem',
                        fontSize: '0.78rem',
                        color: '#3f343c',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                      }}
                    >
                      {opt.color && (
                        <span
                          style={{
                            width: '10px',
                            height: '10px',
                            borderRadius: '999px',
                            background: opt.color,
                            border: '1px solid rgba(0,0,0,0.15)',
                          }}
                        />
                      )}
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div>
            <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#6e5c64', display: 'block', marginBottom: '0.35rem' }}>
              5. Handwritten Card Note
            </span>
            <select
              value={card}
              onChange={(e) => setCard(e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem 0.75rem',
                borderRadius: '10px',
                border: '1px solid #e5d8dc',
                background: '#fff',
                fontSize: '0.84rem',
                color: '#3f343c',
              }}
            >
              {WRAPPING_OPTIONS.cards.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
