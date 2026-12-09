import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PHOTOS } from '../data/content';

export default function PhotoGallery({ onSurprise, onSnowBurst }) {
  const [filter, setFilter] = useState('all');
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [roseBloomed, setRoseBloomed] = useState(false);

  const filteredPhotos =
    filter === 'all' ? PHOTOS : PHOTOS.filter((p) => p.category === filter);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((i) => (i + 1) % filteredPhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((i) => (i - 1 + filteredPhotos.length) % filteredPhotos.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx, filteredPhotos.length]);

  const activePhoto = selectedIdx !== null ? filteredPhotos[selectedIdx] : null;

  return (
    <section
      id="gallery-scene"
      style={{
        position: 'relative',
        padding: 'clamp(4.5rem, 8vw, 7rem) 1.25rem',
        background:
          'linear-gradient(180deg, #fdf7ef 0%, #f9eff2 48%, #f3ebf7 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Subtle scrapbook ribbon & snow accents */}
      <div style={{ maxWidth: '1120px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.25rem', position: 'relative' }}>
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
            My Favourite View
          </span>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
            <h2
              className="font-serif"
              style={{
                fontSize: 'clamp(2.1rem, 4.8vw, 3.25rem)',
                fontWeight: 600,
                color: '#2c242b',
              }}
            >
              Our Little Winter Scrapbook
            </h2>

            {/* Hidden Surprise #3: Interactive Blooming Rose */}
            <motion.button
              type="button"
              aria-label="Touch winter rose"
              onClick={() => {
                setRoseBloomed(true);
                onSurprise('bloom-rose');
                onSnowBurst?.();
              }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.92 }}
              animate={roseBloomed ? { rotate: [0, 12, -10, 0], scale: 1.2 } : {}}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.2rem',
                display: 'inline-flex',
                alignItems: 'center',
              }}
              title="Touch me"
            >
              <svg width="34" height="34" viewBox="0 0 36 36">
                <path d="M18 32 Q18 22 18 18" stroke="#6f9482" strokeWidth="2.2" fill="none" />
                <path d="M18 25 Q12 22 11 26 Q14 29 18 26" fill="#7fa593" />
                <circle
                  cx="18"
                  cy="14"
                  r={roseBloomed ? 9.5 : 6.5}
                  fill="#f3a8bc"
                  style={{ transition: 'all 0.4s ease' }}
                />
                <circle cx="15" cy="12" r={roseBloomed ? 6 : 4} fill="#f8ccd8" />
                <circle cx="21" cy="13" r={roseBloomed ? 5.5 : 3.5} fill="#e58ca5" />
                <circle cx="18" cy="14" r="2.6" fill="#d96b88" />
              </svg>
            </motion.button>
          </div>

          <AnimatePresence>
            {roseBloomed && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="font-hand"
                style={{ fontSize: '1.15rem', color: '#b5637b', marginTop: '0.3rem' }}
              >
                A rose that bloomed just because you touched it, Sunshine ♡
              </motion.p>
            )}
          </AnimatePresence>

          <p
            style={{
              maxWidth: '540px',
              margin: '0.75rem auto 0',
              fontSize: '0.98rem',
              color: '#635761',
              lineHeight: 1.65,
            }}
          >
            Every photograph here is a small piece of why you mean so much to me.
            Click any Polaroid to look closer.
          </p>

          {/* Filter Tabs */}
          <div
            style={{
              display: 'inline-flex',
              gap: '0.45rem',
              marginTop: '1.5rem',
              padding: '0.35rem',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.72)',
              border: '1px solid rgba(214, 178, 119, 0.3)',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {[
              { id: 'all', label: `All Memories (${PHOTOS.length})` },
              { id: 'her', label: 'My Prettiest Girl' },
              { id: 'us', label: 'Us Together' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFilter(tab.id);
                    setSelectedIdx(null);
                  }}
                  style={{
                    border: 'none',
                    borderRadius: '999px',
                    padding: '0.5rem 1.1rem',
                    fontSize: '0.86rem',
                    fontWeight: active ? 600 : 400,
                    cursor: 'pointer',
                    background: active ? '#e9a4b7' : 'transparent',
                    color: active ? '#ffffff' : '#635761',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Polaroid Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(240px, 100%), 1fr))',
            gap: 'clamp(1.15rem, 3vw, 2.1rem)',
            alignItems: 'start',
          }}
        >
          {filteredPhotos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 24, rotate: photo.tilt }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.tilt }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{
                y: -8,
                rotate: 0,
                scale: 1.025,
                boxShadow: '0 22px 44px rgba(44, 36, 43, 0.14)',
              }}
              transition={{ duration: 0.35 }}
              onClick={() => setSelectedIdx(index)}
              style={{
                position: 'relative',
                background: '#ffffff',
                border: '1px solid rgba(214, 178, 119, 0.24)',
                borderRadius: '6px',
                padding: '0.85rem 0.85rem 1.35rem',
                boxShadow: '0 12px 28px rgba(44, 36, 43, 0.08)',
                cursor: 'pointer',
                textAlign: 'left',
                width: '100%',
              }}
            >
              {/* Delicate masking tape / ribbon accent */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '-10px',
                  left: '50%',
                  transform: `translateX(-50%) rotate(${index % 2 === 0 ? -3 : 3}deg)`,
                  width: '58px',
                  height: '18px',
                  background:
                    index % 2 === 0
                      ? 'rgba(246, 201, 212, 0.72)'
                      : 'rgba(243, 228, 200, 0.8)',
                  borderRadius: '2px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
                }}
              />

              <div
                style={{
                  width: '100%',
                  aspectRatio: photo.aspect === 'landscape' ? '4 / 3' : '4 / 5',
                  overflow: 'hidden',
                  borderRadius: '3px',
                  background: '#f5eff2',
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 25%',
                    display: 'block',
                  }}
                />
              </div>

              <div
                style={{
                  marginTop: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <p
                  className="font-hand"
                  style={{
                    fontSize: '1.28rem',
                    color: '#3f343c',
                    lineHeight: 1.2,
                  }}
                >
                  {photo.caption}
                </p>
                <span style={{ fontSize: '0.75rem', color: '#c496a4', flexShrink: 0 }}>
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Full-Screen Memory Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              background: 'rgba(31, 24, 30, 0.84)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                background: '#ffffff',
                padding: '1rem 1rem 1.5rem',
                borderRadius: '10px',
                maxWidth: '520px',
                width: '100%',
                maxHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 30px 70px rgba(0,0,0,0.35)',
              }}
            >
              <button
                type="button"
                aria-label="Close memory"
                onClick={() => setSelectedIdx(null)}
                style={{
                  position: 'absolute',
                  top: '-14px',
                  right: '-14px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '999px',
                  border: 'none',
                  background: '#fdf7ef',
                  color: '#2c242b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.2)',
                }}
              >
                <X size={18} />
              </button>

              <div
                style={{
                  width: '100%',
                  maxHeight: '66vh',
                  overflow: 'hidden',
                  borderRadius: '6px',
                  background: '#f5eff2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  style={{
                    width: '100%',
                    maxHeight: '66vh',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </div>

              <div
                style={{
                  marginTop: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <p className="font-hand" style={{ fontSize: '1.55rem', color: '#2c242b' }}>
                  {activePhoto.caption}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setSelectedIdx(
                        (selectedIdx - 1 + filteredPhotos.length) % filteredPhotos.length
                      )
                    }
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '999px',
                      border: '1px solid #e7d8df',
                      background: '#fdf7ef',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      color: '#5a4d57',
                    }}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span style={{ fontSize: '0.82rem', color: '#7f6e78', minWidth: '48px', textAlign: 'center' }}>
                    {String(selectedIdx + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setSelectedIdx((selectedIdx + 1) % filteredPhotos.length)
                    }
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '999px',
                      border: '1px solid #e7d8df',
                      background: '#fdf7ef',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      color: '#5a4d57',
                    }}
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
