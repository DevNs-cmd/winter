import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Gift } from 'lucide-react';
import Boutique3DCanvas from './Boutique3DCanvas';
import GiftWrappingStation from './GiftWrappingStation';
import {
  BOUTIQUE_ZONES,
  BOUTIQUE_COLLECTIONS,
  BOUTIQUE_SECRETS,
} from './boutiqueData';

export default function LittleBoutiqueScene({ onSnowBurst }) {
  const [enteredShop, setEnteredShop] = useState(false);
  const [bellRung, setBellRung] = useState(false);
  const [activeZone, setActiveZone] = useState('floor');
  const [selectedItem, setSelectedItem] = useState(null);
  const [secretGiftOpened, setSecretGiftOpened] = useState(false);
  const [mirrorLit, setMirrorLit] = useState(false);
  const [mirrorDoubleSecret, setMirrorDoubleSecret] = useState(false);
  const [foundSecrets, setFoundSecrets] = useState([]);
  const [activeSecretToast, setActiveSecretToast] = useState(null);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const discoverSecret = (id) => {
    const item = BOUTIQUE_SECRETS.find((s) => s.id === id);
    if (!item) return;
    setFoundSecrets((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setActiveSecretToast(item);
  };

  const handleEnterBoutique = () => {
    setBellRung(true);
    discoverSecret('doorbell');
    onSnowBurst?.();
    setTimeout(() => {
      setEnteredShop(true);
    }, 650);
  };

  const handleZoneChange = (zoneId) => {
    setActiveZone(zoneId);
    setSelectedItem(null);
    if (zoneId === 'mirror') {
      setMirrorLit(true);
    }
  };

  const handleSecretGiftClick = () => {
    setSecretGiftOpened(true);
    onSnowBurst?.();
  };

  const activeCollection = BOUTIQUE_COLLECTIONS[activeZone];

  return (
    <section
      id="boutique-scene"
      style={{
        position: 'relative',
        minHeight: '100vh',
        padding: 'clamp(4.5rem, 8vw, 7rem) 1.25rem',
        background:
          'linear-gradient(180deg, #ebd5c3 0%, #f8eef1 25%, #fdf7ef 65%, #f4e6ea 100%)',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1080px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.78rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#8d6c78',
              marginBottom: '0.5rem',
            }}
          >
            A Little Boutique, Just for You
          </span>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2.1rem, 4.8vw, 3.3rem)',
              fontWeight: 600,
              color: '#2c242b',
              lineHeight: 1.15,
            }}
          >
            Rishika’s Little Boutique
          </h2>
          <p
            className="font-serif"
            style={{
              fontSize: 'clamp(1.1rem, 2.4vw, 1.4rem)',
              fontStyle: 'italic',
              color: '#8d5b6b',
              marginTop: '0.35rem',
            }}
          >
            “Everything pretty in here reminded me of you.”
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!enteredShop ? (
            /* ================= 2. THE ARRIVAL EXPERIENCE (EXTERIOR) ================= */
            <motion.div
              key="boutique-exterior"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.7 }}
              style={{
                maxWidth: '680px',
                margin: '0 auto',
                background:
                  'linear-gradient(180deg, #f9edf1 0%, #fdf7ef 100%)',
                border: '2px solid rgba(214, 178, 119, 0.55)',
                borderRadius: '28px',
                padding: 'clamp(1.75rem, 4vw, 3rem)',
                boxShadow: '0 28px 65px rgba(92, 64, 51, 0.14)',
                textAlign: 'center',
                position: 'relative',
              }}
            >
              {/* Brass Boutique Sign */}
              <div
                style={{
                  display: 'inline-block',
                  padding: '0.55rem 1.5rem',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #fffdf9, #f3e4c8)',
                  border: '1.5px solid #d6b277',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  letterSpacing: '0.16em',
                  color: '#5c4033',
                  marginBottom: '1.35rem',
                  boxShadow: '0 6px 18px rgba(214, 178, 119, 0.25)',
                }}
              >
                RISHIKA’S LITTLE BOUTIQUE
              </div>

              {/* Arched Shop Windows & Hanging Bell */}
              <div style={{ maxWidth: '340px', margin: '0 auto 1.5rem', position: 'relative' }}>
                <svg viewBox="0 0 320 175" style={{ width: '100%', height: 'auto' }}>
                  {/* Left & Right glowing shop windows */}
                  <rect x="20" y="34" width="84" height="118" rx="42" fill="#ffe9bd" stroke="#d6b277" strokeWidth="4" />
                  <rect x="216" y="34" width="84" height="118" rx="42" fill="#ffe9bd" stroke="#d6b277" strokeWidth="4" />
                  {/* Center Glass Door */}
                  <rect x="118" y="20" width="84" height="145" rx="42" fill="#fff3d6" stroke="#c89d5c" strokeWidth="4.5" />
                  <line x1="160" y1="20" x2="160" y2="165" stroke="#c89d5c" strokeWidth="2.5" />
                  {/* Hanging Door Bell */}
                  <motion.g
                    animate={bellRung ? { rotate: [0, 22, -20, 14, -10, 0] } : {}}
                    transition={{ duration: 0.7 }}
                    style={{ transformOrigin: '160px 26px' }}
                  >
                    <path d="M153 38 Q160 24 167 38 Z" fill="#d6b277" />
                    <circle cx="160" cy="40" r="2.5" fill="#8c5a3c" />
                  </motion.g>
                  {/* Snow on sill */}
                  <rect x="8" y="160" width="304" height="12" rx="6" fill="#fcfdff" />
                </svg>
              </div>

              <p className="font-serif" style={{ fontSize: '1.65rem', color: '#2c242b' }}>
                Well well well... look who’s here.
              </p>
              <p className="font-serif" style={{ fontSize: '1.45rem', fontStyle: 'italic', color: '#9e5368', marginTop: '0.35rem' }}>
                Welcome, Princess.
              </p>
              <p style={{ marginTop: '0.75rem', color: '#5f525c', fontSize: '0.98rem' }}>
                Everything in this little shop is here because it reminded me of you.
              </p>

              <motion.button
                type="button"
                onClick={handleEnterBoutique}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  marginTop: '1.65rem',
                  background: 'linear-gradient(135deg, #f3b5c4 0%, #d97c93 55%, #d6b277 100%)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '0.95rem 2.25rem',
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  boxShadow: '0 12px 30px rgba(217, 124, 147, 0.3)',
                }}
              >
                Come inside, Baby ♡
              </motion.button>
            </motion.div>
          ) : (
            /* ================= 3. INTERACTIVE BOUTIQUE INTERIOR ================= */
            <motion.div
              key="boutique-interior"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              {/* Zone Navigation Pills */}
              <div
                style={{
                  display: 'flex',
                  gap: '0.45rem',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                }}
              >
                {BOUTIQUE_ZONES.map((z) => {
                  const active = activeZone === z.id;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => handleZoneChange(z.id)}
                      style={{
                        border: active ? '1.5px solid #d97c93' : '1px solid rgba(214, 178, 119, 0.45)',
                        background: active ? '#e9a4b7' : 'rgba(255,255,255,0.82)',
                        color: active ? '#ffffff' : '#5a4942',
                        borderRadius: '999px',
                        padding: '0.45rem 0.95rem',
                        fontSize: '0.82rem',
                        fontWeight: active ? 600 : 500,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {z.label}
                    </button>
                  );
                })}
              </div>

              {/* 3D Parisian Boutique Stage */}
              <div style={{ position: 'relative' }}>
                <Boutique3DCanvas
                  activeZone={activeZone}
                  secretGiftOpened={secretGiftOpened}
                  mirrorLit={mirrorLit}
                  onSelectZone={handleZoneChange}
                  onOpenSecretGift={handleSecretGiftClick}
                />

                {/* Centerpiece Secret Gift CTA Pill */}
                <button
                  type="button"
                  onClick={handleSecretGiftClick}
                  style={{
                    position: 'absolute',
                    bottom: '14px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'rgba(255, 253, 249, 0.92)',
                    border: '1px solid #d6b277',
                    borderRadius: '999px',
                    padding: '0.48rem 1.15rem',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: '#5c4033',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    boxShadow: '0 8px 22px rgba(44, 36, 43, 0.16)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Gift size={14} color="#d97c93" />
                  <span>{secretGiftOpened ? 'Opened: For my Babygurll ♡' : 'Tap Center Box: "For my Babygurll."'}</span>
                </button>
              </div>

              {/* Secret Gift Reveal Card */}
              <AnimatePresence>
                {secretGiftOpened && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    style={{
                      background: 'linear-gradient(135deg, #fffaf2 0%, #fdecef 100%)',
                      border: '1.5px solid #d6b277',
                      borderRadius: '22px',
                      padding: '1.5rem',
                      textAlign: 'center',
                      boxShadow: '0 18px 40px rgba(214, 178, 119, 0.2)',
                    }}
                  >
                    <h3 className="font-serif" style={{ fontSize: '1.85rem', color: '#9e3f5b' }}>
                      Surprise, Apsaraaaa! ♡
                    </h3>
                    <p style={{ marginTop: '0.6rem', color: '#4f3f45', lineHeight: 1.7, maxWidth: '580px', marginInline: 'auto' }}>
                      If I could fill this entire shop with things that make you happy, I would.
                      <br />
                      But honestly, my favourite thing in this shop is still the girl it was made for.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Active Zone Interactive Panel */}
              {activeZone === 'wrapping' && (
                <GiftWrappingStation onSnowBurst={onSnowBurst} />
              )}

              {activeZone === 'mirror' && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => setMirrorLit(true)}
                  onDoubleClick={() => {
                    setMirrorDoubleSecret(true);
                    discoverSecret('mirror-double');
                  }}
                  style={{
                    maxWidth: '480px',
                    margin: '0 auto',
                    width: '100%',
                    background: mirrorLit
                      ? 'linear-gradient(180deg, #fffdf9 0%, #fceef3 100%)'
                      : '#f5eff2',
                    border: '4px solid #d6b277',
                    borderRadius: '240px 240px 24px 24px',
                    padding: '2.5rem 1.75rem',
                    textAlign: 'center',
                    boxShadow: mirrorLit
                      ? '0 0 45px rgba(246, 201, 212, 0.55), inset 0 0 24px rgba(255, 229, 178, 0.45)'
                      : '0 16px 36px rgba(44,36,43,0.1)',
                    cursor: 'pointer',
                  }}
                >
                  <p className="font-hand" style={{ fontSize: '1.65rem', color: '#9e3f5b', lineHeight: 1.45, whiteSpace: 'pre-line' }}>
                    {"Just a reminder...\n\nYou're beautiful.\nYou're precious.\nYou're adorable.\nAnd you deserve to feel like a Princess every single day."}
                  </p>
                  <p style={{ marginTop: '0.85rem', fontSize: '0.76rem', color: '#8d6c78' }}>
                    {mirrorDoubleSecret
                      ? '✨ Double-tap secret: Still the prettiest girl I have ever seen, Apsaraaaa.'
                      : 'Double-tap the mirror for a secret ♡'}
                  </p>
                </motion.div>
              )}

              {/* Collections A, B, C, D */}
              {activeCollection && activeCollection.items && (
                <div
                  style={{
                    background: 'rgba(255, 253, 249, 0.88)',
                    border: '1px solid rgba(214, 178, 119, 0.4)',
                    borderRadius: '24px',
                    padding: 'clamp(1.25rem, 3vw, 2rem)',
                  }}
                >
                  <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
                    <h3 className="font-serif" style={{ fontSize: '1.75rem', color: '#2c242b' }}>
                      {activeCollection.title}
                    </h3>
                    <p className="font-serif" style={{ fontStyle: 'italic', color: '#8d5b6b', marginTop: '0.25rem' }}>
                      “{activeCollection.subtitle}”
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(min(175px, 100%), 1fr))',
                      gap: '0.9rem',
                    }}
                  >
                    {activeCollection.items.map((item) => {
                      const isSel = selectedItem?.id === item.id;
                      return (
                        <motion.button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setSelectedItem(item);
                            if (item.id === 'teddy') discoverSecret('teddy-note');
                            if (item.id === 'jbox') discoverSecret('jewellery-compliment');
                            if (item.id === 'ribbon') discoverSecret('ribbon-secret');
                            if (item.id === 'choco') discoverSecret('choco-note');
                            if (item.id === 'perfume') discoverSecret('perfume-spritz');
                          }}
                          whileHover={{ y: -4 }}
                          style={{
                            background: isSel ? '#fdf0f3' : '#fff',
                            border: isSel ? '1.5px solid #d97c93' : '1px solid #eadce0',
                            borderRadius: '16px',
                            padding: '1rem 0.85rem',
                            cursor: 'pointer',
                            textAlign: 'center',
                          }}
                        >
                          <div style={{ fontSize: '1.9rem', marginBottom: '0.4rem' }}>{item.icon}</div>
                          <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#2c242b' }}>{item.name}</div>
                        </motion.button>
                      );
                    })}
                  </div>

                  {selectedItem && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        marginTop: '1.15rem',
                        background: '#fffaf3',
                        border: '1px solid #d6b277',
                        borderRadius: '14px',
                        padding: '0.85rem 1.15rem',
                        textAlign: 'center',
                      }}
                    >
                      <p className="font-hand" style={{ fontSize: '1.35rem', color: '#8c3f56' }}>
                        {selectedItem.note}
                      </p>
                    </motion.div>
                  )}
                </div>
              )}

              {/* Collection E: Memory Collection (Actual Uploaded Photos) */}
              {activeZone === 'memories' && (
                <div
                  style={{
                    background: 'rgba(255, 253, 249, 0.88)',
                    border: '1px solid rgba(214, 178, 119, 0.4)',
                    borderRadius: '24px',
                    padding: 'clamp(1.25rem, 3vw, 2rem)',
                  }}
                >
                  <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
                    <h3 className="font-serif" style={{ fontSize: '1.75rem', color: '#2c242b' }}>
                      {BOUTIQUE_COLLECTIONS.memories.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: '#6e5c64' }}>
                      {BOUTIQUE_COLLECTIONS.memories.subtitle}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(min(170px, 100%), 1fr))',
                      gap: '1rem',
                    }}
                  >
                    {BOUTIQUE_COLLECTIONS.memories.photos.map((p, idx) => (
                      <motion.button
                        key={p.src}
                        type="button"
                        onClick={() => setLightboxPhoto(p)}
                        whileHover={{ y: -5 }}
                        style={{
                          background: '#fff',
                          border: '2px solid #d6b277',
                          borderRadius: '10px',
                          padding: '0.5rem 0.5rem 0.9rem',
                          cursor: 'pointer',
                          boxShadow: '0 10px 24px rgba(44,36,43,0.08)',
                        }}
                      >
                        <div style={{ aspectRatio: '4 / 5', overflow: 'hidden', borderRadius: '6px' }}>
                          <img
                            src={p.src}
                            alt={p.caption}
                            loading="lazy"
                            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%' }}
                          />
                        </div>
                        <p className="font-hand" style={{ marginTop: '0.5rem', fontSize: '1.15rem', color: '#3f343c' }}>
                          {p.caption}
                        </p>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* 8. Secret Little Discoveries Shelf */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.65)',
                  border: '1px solid rgba(214, 178, 119, 0.35)',
                  borderRadius: '20px',
                  padding: '1.15rem',
                  textAlign: 'center',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', marginBottom: '0.65rem' }}>
                  <Sparkles size={15} color="#d97c93" />
                  <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#5c4033' }}>
                    Hidden Boutique Discoveries: {foundSecrets.length} / {BOUTIQUE_SECRETS.length}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                  {[
                    { id: 'shelf-heart', label: '♡ Engraved Heart' },
                    { id: 'book-photo', label: '📖 Boutique Book' },
                    { id: 'boutique-buddy', label: '🧸 Shopkeeper Wave' },
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => discoverSecret(b.id)}
                      style={{
                        background: '#fffdf9',
                        border: '1px solid #e5d8dc',
                        borderRadius: '999px',
                        padding: '0.35rem 0.8rem',
                        fontSize: '0.78rem',
                        color: '#5a4942',
                        cursor: 'pointer',
                      }}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>

                {activeSecretToast && (
                  <p className="font-hand" style={{ marginTop: '0.65rem', fontSize: '1.22rem', color: '#9e3f5b' }}>
                    {activeSecretToast.message}
                  </p>
                )}
              </div>

              {/* 9. Closing Scene */}
              <div style={{ textAlign: 'center', maxWidth: '580px', margin: '1rem auto 0' }}>
                <p className="font-serif" style={{ fontSize: '1.55rem', color: '#2c242b' }}>
                  Did you find something you liked, Baby?
                </p>
                <p style={{ marginTop: '0.6rem', color: '#5f525c', lineHeight: 1.75 }}>
                  Everything in here was chosen with you in mind.
                  <br />
                  But if I could give you just one thing, it would be the feeling of knowing how special you are to me.
                </p>
                <p className="font-hand" style={{ marginTop: '0.85rem', fontSize: '1.55rem', color: '#9e3f5b' }}>
                  Thank you for visiting my little boutique, Princess. ♡
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 90,
              background: 'rgba(31, 24, 30, 0.85)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                background: '#fff',
                padding: '0.85rem 0.85rem 1.4rem',
                borderRadius: '10px',
                maxWidth: '460px',
                width: '100%',
              }}
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close"
                style={{
                  position: 'absolute',
                  top: '-12px',
                  right: '-12px',
                  width: '34px',
                  height: '34px',
                  borderRadius: '999px',
                  border: 'none',
                  background: '#fdf7ef',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={16} />
              </button>
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.caption}
                style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: '6px' }}
              />
              <p className="font-hand" style={{ marginTop: '0.65rem', fontSize: '1.4rem', textAlign: 'center', color: '#2c242b' }}>
                {lightboxPhoto.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
