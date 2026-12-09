import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { Play, Pause, RotateCcw, Volume2, Bookmark, X } from 'lucide-react';
import {
  KHO_GAYE_LYRICS,
  KHO_GAYE_FINAL_MESSAGE,
  FAVOURITE_LYRIC_TIME,
} from './khoGayeLyrics';
import { khoGayeAudio } from './KhoGayeAudioEngine';
import WaveformVisualizer from './WaveformVisualizer';

const FLASHBACK_MEMORIES = [
  { src: '/photos/photo-03.jpg', caption: 'Right where I always want to be.' },
  { src: '/photos/photo-08.jpg', caption: 'The safest place in the world.' },
  { src: '/photos/photo-09.jpg', caption: 'My favourite hand to hold.' },
  { src: '/photos/photo-13.jpg', caption: 'A picture I could look at forever.' },
  { src: '/photos/photo-05.jpg', caption: 'My favourite view, always.' },
  { src: '/photos/photo-15.jpg', caption: 'Looking at you is my favourite habit.' },
  { src: '/photos/photo-11.jpg', caption: 'Ordinary moments feel softer with you.' },
  { src: '/photos/photo-16.jpg', caption: 'My favourite little Cutue. ♡' },
];

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function KhoGayeScene({
  onSongStart,
  keepPlaying,
  onToggleKeepPlaying,
  isPlayingExternal,
  onPlayStateChange,
}) {
  const diaryCoverRef = useRef(null);
  const [diaryOpened, setDiaryOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(197);
  const [volume, setVolume] = useState(0.85);
  const [audioError, setAudioError] = useState(false);
  const [manualPage, setManualPage] = useState(null);

  // Interactive diary elements
  const [coffeeSteamBurst, setCoffeeSteamBurst] = useState(false);
  const [flowerNote, setFlowerNote] = useState(false);
  const [heartNote, setHeartNote] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState(null);

  // Attach single shared audio listeners
  useEffect(() => {
    const audio = khoGayeAudio.ensureInit();
    audio.volume = volume;

    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onMeta = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };
    const onPlay = () => {
      setIsPlaying(true);
      onPlayStateChange?.(true);
    };
    const onPause = () => {
      setIsPlaying(false);
      onPlayStateChange?.(false);
    };
    const onEnded = () => {
      setIsPlaying(false);
      onPlayStateChange?.(false);
      setManualPage(5); // Show final personal message diary page
    };
    const onErr = () => setAudioError(true);

    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onErr);

    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onErr);
    };
  }, []);

  // Sync if paused externally
  useEffect(() => {
    if (isPlayingExternal === false && isPlaying) {
      khoGayeAudio.pause();
    }
  }, [isPlayingExternal]);

  // 60 FPS lyric sync loop while playing (smoother than 250ms HTMLAudio timeupdate)
  useEffect(() => {
    if (!isPlaying) return;
    let rafId;
    const tick = () => {
      const audio = khoGayeAudio.ensureInit();
      setCurrentTime(audio.currentTime || 0);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleOpenAndPlay = async () => {
    onSongStart?.();
    if (!diaryOpened && diaryCoverRef.current) {
      gsap.to(diaryCoverRef.current, {
        scale: 1.05,
        y: -8,
        duration: 0.65,
        ease: 'power2.out',
        onComplete: () => setDiaryOpened(true),
      });
    } else {
      setDiaryOpened(true);
    }

    try {
      await khoGayeAudio.play();
      setAudioError(false);
    } catch {
      setAudioError(true);
    }
  };

  const togglePlayPause = async () => {
    if (isPlaying) {
      khoGayeAudio.pause();
    } else {
      onSongStart?.();
      try {
        await khoGayeAudio.play();
      } catch {
        setAudioError(true);
      }
    }
  };

  const handleReplay = async () => {
    setManualPage(null);
    khoGayeAudio.seek(0);
    onSongStart?.();
    try {
      await khoGayeAudio.play();
    } catch {
      setAudioError(true);
    }
  };

  const handleBookmarkClick = async () => {
    setManualPage(null);
    khoGayeAudio.seek(FAVOURITE_LYRIC_TIME);
    if (!isPlaying) {
      onSongStart?.();
      try {
        await khoGayeAudio.play();
      } catch {
        // ignore
      }
    }
  };

  // Active lyric line from timestamp
  const activeLyric = useMemo(() => {
    return KHO_GAYE_LYRICS.find(
      (line) => currentTime >= line.start && currentTime < line.end
    );
  }, [currentTime]);

  const activePage = useMemo(() => {
    if (manualPage !== null) return manualPage;
    if (currentTime >= duration - 1.5 && duration > 10) return 5;
    if (activeLyric) return activeLyric.page;
    const next = KHO_GAYE_LYRICS.find((l) => l.start > currentTime);
    return next ? next.page : 1;
  }, [manualPage, activeLyric, currentTime, duration]);

  const pageLyrics = useMemo(
    () => KHO_GAYE_LYRICS.filter((l) => l.page === activePage),
    [activePage]
  );

  // Smoothly cycle through our couple photos as a romantic flashback while the song plays
  const flashbackIdx = useMemo(() => {
    return Math.floor(currentTime / 14) % FLASHBACK_MEMORIES.length;
  }, [currentTime]);
  const activeFlashback = FLASHBACK_MEMORIES[flashbackIdx];

  const handlePageDragEnd = (_, info) => {
    if (info.offset.x < -55) {
      setManualPage((p) => Math.min(5, (p ?? activePage) + 1));
    } else if (info.offset.x > 55) {
      setManualPage((p) => Math.max(1, (p ?? activePage) - 1));
    }
  };

  return (
    <section
      id="kho-gaye-scene"
      style={{
        position: 'relative',
        minHeight: '100vh',
        padding: 'clamp(4.5rem, 8vw, 7rem) 1.25rem',
        background:
          'radial-gradient(circle at 50% 25%, #3d281f 0%, #2a1b15 55%, #1d120d 100%)',
        color: '#f5eadc',
        overflow: 'hidden',
      }}
    >
      {/* Subtle vintage film grain & warm table vignette */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.08,
          backgroundImage:
            'radial-gradient(#e9d8c4 0.75px, transparent 0.75px)',
          backgroundSize: '18px 18px',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1020px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Chapter Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.78rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#d9b984',
              marginBottom: '0.6rem',
            }}
          >
            Our Little Song
          </span>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2rem, 4.6vw, 3.2rem)',
              fontWeight: 600,
              color: '#f8efe2',
              lineHeight: 1.15,
            }}
          >
            Somewhere Between These Lines, I Found You.
          </h2>
        </div>

        <AnimatePresence mode="wait">
          {!diaryOpened ? (
            /* ================= OPENING: CLOSED VINTAGE DIARY & COFFEE ================= */
            <motion.div
              key="closed-diary"
              ref={diaryCoverRef}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.7 }}
              style={{
                maxWidth: '760px',
                margin: '0 auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1.85rem',
              }}
            >
              {/* Wooden Table Stage with Closed Diary + Coffee Cup + Tucked Photo */}
              <div
                className="kho-gaye-cover-stage"
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '580px',
                  padding: 'clamp(1.75rem, 4vw, 2.75rem)',
                  borderRadius: '28px',
                  background:
                    'linear-gradient(145deg, #4b3226 0%, #332018 100%)',
                  border: '1px solid rgba(217, 185, 132, 0.28)',
                  boxShadow: '0 30px 70px rgba(0, 0, 0, 0.45)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                {/* Tucked-in Sepia Photo of Rishika */}
                <motion.button
                  type="button"
                  onClick={() => setLightboxSrc('/photos/photo-02.jpg')}
                  whileHover={{ rotate: 4, scale: 1.04 }}
                  style={{
                    position: 'absolute',
                    top: '-18px',
                    right: '24px',
                    width: '84px',
                    padding: '5px 5px 14px',
                    background: '#f7efe2',
                    border: 'none',
                    borderRadius: '4px',
                    transform: 'rotate(7deg)',
                    boxShadow: '0 10px 24px rgba(0,0,0,0.35)',
                    cursor: 'pointer',
                  }}
                  title="Tucked inside the diary"
                >
                  <img
                    src="/photos/photo-02.jpg"
                    alt="Rishika"
                    style={{
                      width: '100%',
                      height: '82px',
                      objectFit: 'cover',
                      filter: 'sepia(0.28) contrast(1.04)',
                      borderRadius: '2px',
                    }}
                  />
                </motion.button>

                {/* Steaming Coffee Cup beside diary */}
                <motion.button
                  type="button"
                  onClick={() => setCoffeeSteamBurst((v) => !v)}
                  whileHover={{ scale: 1.06 }}
                  style={{
                    position: 'absolute',
                    bottom: '18px',
                    left: '20px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                  title="Click for warm coffee steam"
                >
                  <svg width="64" height="72" viewBox="0 0 64 72">
                    {/* Animated Steam */}
                    <path
                      d="M24 22 Q20 14 26 6"
                      stroke="rgba(247, 239, 226, 0.65)"
                      strokeWidth="2.2"
                      fill="none"
                      strokeLinecap="round"
                      style={{ animation: 'steamRise 2.4s ease-in-out infinite' }}
                    />
                    <path
                      d="M36 22 Q40 13 34 4"
                      stroke="rgba(247, 239, 226, 0.55)"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      style={{ animation: 'steamRise 2.8s ease-in-out infinite 0.5s' }}
                    />
                    <ellipse cx="30" cy="58" rx="22" ry="6" fill="#d8c3aa" />
                    <path d="M14 30 L46 30 L42 54 Q30 60 18 54 Z" fill="#efe2d1" />
                    <ellipse cx="30" cy="30" rx="16" ry="5" fill="#6b3e26" />
                    <path d="M45 34 Q54 34 54 42 Q54 48 44 48" fill="none" stroke="#efe2d1" strokeWidth="3.5" />
                  </svg>
                </motion.button>

                {coffeeSteamBurst && (
                  <p
                    className="font-hand"
                    style={{
                      position: 'absolute',
                      bottom: '86px',
                      left: '16px',
                      background: '#f7efe2',
                      color: '#3b271e',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '10px',
                      fontSize: '1.05rem',
                      boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
                    }}
                  >
                    Warm coffee & your favourite song ☕♡
                  </p>
                )}

                {/* Diary Cover Typography */}
                <p className="font-hand" style={{ fontSize: '1.55rem', color: '#e6d4be' }}>
                  There's this one song...
                </p>
                <p className="font-hand" style={{ fontSize: '1.45rem', color: '#d9b984', marginTop: '0.25rem' }}>
                  And somehow, it reminds me of you.
                </p>

                <h3
                  className="font-serif"
                  style={{
                    fontSize: 'clamp(2.2rem, 4.8vw, 3.1rem)',
                    letterSpacing: '0.04em',
                    color: '#f8efe2',
                    margin: '1.25rem 0 0.4rem',
                  }}
                >
                  A Little Surprise ♡
                </h3>

                <p style={{ fontSize: '0.92rem', color: '#cbb39b', marginBottom: '1.6rem' }}>
                  Press play and listen closely, Baby.
                </p>

                <motion.button
                  type="button"
                  onClick={handleOpenAndPlay}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    background: 'linear-gradient(135deg, #d9b984 0%, #b38352 100%)',
                    color: '#231712',
                    border: '1px solid rgba(248, 239, 226, 0.55)',
                    borderRadius: '999px',
                    padding: '0.9rem 2.1rem',
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.35)',
                  }}
                >
                  <Play size={18} fill="#231712" />
                  <span>Open Diary & Play</span>
                </motion.button>
              </div>
            </motion.div>
          ) : (
            /* ================= OPEN DIARY SPREAD + SYNCED LYRICS ================= */
            <motion.div
              key="open-diary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              {/* Custom Integrated Coffee-Gold Music Player Bar */}
              <div
                style={{
                  background: 'rgba(42, 27, 21, 0.88)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(217, 185, 132, 0.32)',
                  borderRadius: '20px',
                  padding: '0.95rem 1.25rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.85rem',
                  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    aria-label={isPlaying ? 'Pause Kho Gaye' : 'Play Kho Gaye'}
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '999px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #d9b984, #b38352)',
                      color: '#231712',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    {isPlaying ? <Pause size={18} /> : <Play size={18} fill="#231712" />}
                  </button>

                  <div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#f8efe2' }}>
                      Our Little Song ♡
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#c7b099' }}>
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div style={{ flex: '1 1 200px', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input
                    type="range"
                    min={0}
                    max={duration || 197}
                    step={0.5}
                    value={currentTime}
                    onChange={(e) => khoGayeAudio.seek(Number(e.target.value))}
                    aria-label="Seek song progress"
                    style={{ width: '100%', accentColor: '#d9b984', cursor: 'pointer' }}
                  />
                  <WaveformVisualizer isPlaying={isPlaying} />
                </div>

                {/* Volume, Replay & Keep Playing */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Volume2 size={15} color="#d9b984" />
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={volume}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setVolume(v);
                        khoGayeAudio.setVolume(v);
                      }}
                      aria-label="Volume"
                      style={{ width: '64px', accentColor: '#d9b984', cursor: 'pointer' }}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleReplay}
                    title="Replay song"
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(217,185,132,0.3)',
                      borderRadius: '999px',
                      padding: '0.4rem 0.7rem',
                      color: '#e6d4be',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.78rem',
                    }}
                  >
                    <RotateCcw size={13} />
                    <span>Replay</span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleKeepPlaying}
                    style={{
                      background: keepPlaying ? '#d9b984' : 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(217,185,132,0.35)',
                      borderRadius: '999px',
                      padding: '0.42rem 0.85rem',
                      color: keepPlaying ? '#231712' : '#f5eadc',
                      cursor: 'pointer',
                      fontSize: '0.78rem',
                      fontWeight: 500,
                    }}
                  >
                    {keepPlaying ? 'Keeping song playing ♡' : 'Keep this song playing ♡'}
                  </button>
                </div>
              </div>

              {audioError && (
                <p style={{ textAlign: 'center', color: '#e8b498', fontSize: '0.9rem' }}>
                  Tap Play above if your browser paused audio loading.
                </p>
              )}

              {/* Cream Diary Spread */}
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={handlePageDragEnd}
                style={{
                  position: 'relative',
                  background:
                    'linear-gradient(180deg, #f8f0e3 0%, #f1e4d1 100%)',
                  color: '#36241c',
                  borderRadius: '22px',
                  padding: 'clamp(1.75rem, 4vw, 3rem)',
                  border: '1px solid rgba(140, 90, 60, 0.35)',
                  boxShadow: '0 28px 70px rgba(0, 0, 0, 0.45)',
                  overflow: 'hidden',
                  cursor: 'grab',
                }}
              >
                {/* Coffee stain ring accent */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    bottom: '-28px',
                    right: '-18px',
                    width: '130px',
                    height: '130px',
                    borderRadius: '999px',
                    border: '6px solid rgba(140, 90, 60, 0.08)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Ribbon Bookmark to Favourite Lyric */}
                <button
                  type="button"
                  onClick={handleBookmarkClick}
                  title="Jump to favourite lyric: Main tera, tu meri"
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: '24px',
                    background: '#8c3f32',
                    color: '#f8efe2',
                    border: 'none',
                    borderRadius: '0 0 8px 8px',
                    padding: '0.55rem 0.7rem 0.7rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.75rem',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                  }}
                >
                  <Bookmark size={13} />
                  <span>Fav Lyric</span>
                </button>

                {/* Top Margin Interactive Polaroids, Dried Flower & Handwritten Heart */}
                <div
                  className="kho-gaye-diary-header"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    marginBottom: '1.75rem',
                    paddingRight: '5.5rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    {['/photos/photo-08.jpg', '/photos/photo-03.jpg'].map((src, idx) => (
                      <motion.button
                        key={src}
                        type="button"
                        onClick={() => setLightboxSrc(src)}
                        whileHover={{ scale: 1.08, rotate: 0 }}
                        style={{
                          background: '#fffaf2',
                          border: '1px solid rgba(140, 90, 60, 0.25)',
                          padding: '4px 4px 10px',
                          borderRadius: '4px',
                          transform: `rotate(${idx === 0 ? -4 : 5}deg)`,
                          boxShadow: '0 6px 16px rgba(54,36,28,0.16)',
                          cursor: 'pointer',
                        }}
                      >
                        <img
                          src={src}
                          alt="Memory"
                          style={{
                            width: '54px',
                            height: '58px',
                            objectFit: 'cover',
                            filter: 'sepia(0.25)',
                            borderRadius: '2px',
                            display: 'block',
                          }}
                        />
                      </motion.button>
                    ))}
                  </div>

                  {/* Dried Flower + Handwritten Heart in Margin */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                    <motion.button
                      type="button"
                      onClick={() => setFlowerNote((v) => !v)}
                      whileHover={{ scale: 1.15 }}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '1.35rem',
                      }}
                      title="Touch dried flower"
                    >
                      🥀
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={() => setHeartNote((v) => !v)}
                      whileHover={{ scale: 1.18 }}
                      className="font-hand"
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '1.55rem',
                        color: '#8c3f32',
                      }}
                      title="Touch handwritten heart"
                    >
                      ♡
                    </motion.button>
                  </div>
                </div>

                {(flowerNote || heartNote) && (
                  <p
                    className="font-hand"
                    style={{
                      background: 'rgba(217, 185, 132, 0.22)',
                      borderLeft: '3px solid #8c5a3c',
                      padding: '0.5rem 0.9rem',
                      borderRadius: '6px',
                      marginBottom: '1.25rem',
                      fontSize: '1.22rem',
                      color: '#523426',
                    }}
                  >
                    {heartNote
                      ? 'Margin note: You are my favourite line in every story, Baby. ♡'
                      : 'Pressed flower secret: You make even quiet moments feel unforgettable. ♡'}
                  </p>
                )}

                {/* Special Lyrical Moment Banners */}
                <AnimatePresence>
                  {activeLyric?.moment === 'refrain' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.85rem',
                        marginBottom: '1.25rem',
                      }}
                    >
                      <motion.span
                        initial={{ x: -36 }}
                        animate={{ x: 0 }}
                        className="font-hand"
                        style={{ fontSize: '1.5rem', color: '#8c3f32' }}
                      >
                        Main tera
                      </motion.span>
                      <span style={{ color: '#b38352' }}>♡</span>
                      <motion.span
                        initial={{ x: 36 }}
                        animate={{ x: 0 }}
                        className="font-hand"
                        style={{ fontSize: '1.5rem', color: '#8c3f32' }}
                      >
                        Rishika
                      </motion.span>
                    </motion.div>
                  )}

                  {activeLyric?.moment === 'khoGaye' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="font-hand"
                      style={{
                        textAlign: 'center',
                        fontSize: '1.45rem',
                        color: '#8c3f32',
                        marginBottom: '1rem',
                      }}
                    >
                      ♡ Dheere dheere se... ek saath ♡
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Diary Page Content: Lyrics + Romantic Flashback (Pages 1-4) OR Final Message (Page 5) */}
                {activePage <= 4 ? (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))',
                      gap: '1.5rem',
                      alignItems: 'center',
                    }}
                  >
                    {/* Left Diary Page: Romantic Couple Flashback Polaroid */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: '#8c5a3c',
                          marginBottom: '0.55rem',
                        }}
                      >
                        Our Memories • Flashback {String(flashbackIdx + 1).padStart(2, '0')} / {String(FLASHBACK_MEMORIES.length).padStart(2, '0')}
                      </span>

                      <motion.button
                        type="button"
                        onClick={() => setLightboxSrc(activeFlashback.src)}
                        whileHover={{ scale: 1.02 }}
                        style={{
                          position: 'relative',
                          background: '#fffaf2',
                          border: '1px solid rgba(140, 90, 60, 0.28)',
                          borderRadius: '8px',
                          padding: '0.65rem 0.65rem 1.15rem',
                          boxShadow: '0 14px 32px rgba(54, 36, 28, 0.18)',
                          cursor: 'pointer',
                          width: '100%',
                          maxWidth: '280px',
                          transform: 'rotate(-1.5deg)',
                        }}
                      >
                        <div
                          style={{
                            width: '100%',
                            aspectRatio: '4 / 4.4',
                            overflow: 'hidden',
                            borderRadius: '4px',
                            background: '#e9dccb',
                          }}
                        >
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={activeFlashback.src}
                              src={activeFlashback.src}
                              alt={activeFlashback.caption}
                              initial={{ opacity: 0, scale: 1.07 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 1.1, ease: 'easeOut' }}
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center 25%',
                                filter: 'sepia(0.18) contrast(1.03)',
                                display: 'block',
                              }}
                            />
                          </AnimatePresence>
                        </div>

                        <p
                          className="font-hand"
                          style={{
                            marginTop: '0.7rem',
                            fontSize: '1.28rem',
                            color: '#4a3226',
                            textAlign: 'center',
                          }}
                        >
                          {activeFlashback.caption}
                        </p>
                      </motion.button>
                    </div>

                    {/* Right Diary Page: Synced Handwritten Lyrics */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem', minHeight: '240px', justifyContent: 'center' }}>
                      {pageLyrics.map((line) => {
                        const isCurrent = activeLyric?.id === line.id;
                        const isPast = currentTime >= line.end;
                        return (
                          <motion.p
                            key={line.id}
                            animate={{
                              opacity: isCurrent ? 1 : isPast ? 0.52 : 0.38,
                              scale: isCurrent ? 1.03 : 1,
                            }}
                            transition={{ duration: 0.45 }}
                            className="font-hand"
                            style={{
                              fontSize: isCurrent
                                ? 'clamp(1.65rem, 3.2vw, 2.15rem)'
                                : 'clamp(1.32rem, 2.4vw, 1.62rem)',
                              color: isCurrent ? '#2b1810' : '#6e5243',
                              textShadow: isCurrent ? '0 0 18px rgba(217, 185, 132, 0.7)' : 'none',
                              lineHeight: 1.35,
                              textAlign: 'center',
                            }}
                          >
                            {line.text}
                          </motion.p>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  /* Page 5: Final Personal Message */
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ textAlign: 'left', maxWidth: '640px', margin: '0 auto' }}
                  >
                    <h3
                      className="font-serif"
                      style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2rem)', color: '#3b241a', marginBottom: '1rem' }}
                    >
                      {KHO_GAYE_FINAL_MESSAGE.heading}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {KHO_GAYE_FINAL_MESSAGE.paragraphs.map((p, i) => (
                        <p
                          key={i}
                          className="font-hand"
                          style={{
                            fontSize: 'clamp(1.32rem, 2.5vw, 1.52rem)',
                            color: i === KHO_GAYE_FINAL_MESSAGE.paragraphs.length - 1 ? '#8c3f32' : '#4a3226',
                            lineHeight: 1.42,
                          }}
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                    <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                      <p className="font-serif" style={{ fontStyle: 'italic', color: '#6e4d3b', marginBottom: '0.85rem' }}>
                        {KHO_GAYE_FINAL_MESSAGE.closing}
                      </p>
                      <button
                        type="button"
                        onClick={handleReplay}
                        style={{
                          background: 'linear-gradient(135deg, #8c5a3c, #5c3824)',
                          color: '#f8efe2',
                          border: 'none',
                          borderRadius: '999px',
                          padding: '0.75rem 1.85rem',
                          fontSize: '0.95rem',
                          fontWeight: 500,
                          cursor: 'pointer',
                        }}
                      >
                        Play it one more time ♡
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Diary Page Switcher Dots */}
                <div
                  style={{
                    marginTop: '2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                  }}
                >
                  {[1, 2, 3, 4, 5].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setManualPage(p)}
                      aria-label={`Diary page ${p}`}
                      style={{
                        width: activePage === p ? '22px' : '8px',
                        height: '8px',
                        borderRadius: '999px',
                        border: 'none',
                        background: activePage === p ? '#8c5a3c' : 'rgba(140, 90, 60, 0.3)',
                        cursor: 'pointer',
                        transition: 'all 0.25s ease',
                      }}
                    />
                  ))}
                  {manualPage !== null && (
                    <button
                      type="button"
                      onClick={() => setManualPage(null)}
                      style={{
                        marginLeft: '0.5rem',
                        background: 'none',
                        border: 'none',
                        fontSize: '0.75rem',
                        color: '#8c5a3c',
                        textDecoration: 'underline',
                        cursor: 'pointer',
                      }}
                    >
                      Sync to song
                    </button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sepia Polaroid Lightbox */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxSrc(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 90,
              background: 'rgba(22, 13, 9, 0.85)',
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
                background: '#f8f0e3',
                padding: '0.85rem 0.85rem 1.4rem',
                borderRadius: '8px',
                maxWidth: '440px',
                width: '100%',
              }}
            >
              <button
                type="button"
                onClick={() => setLightboxSrc(null)}
                aria-label="Close photo"
                style={{
                  position: 'absolute',
                  top: '-12px',
                  right: '-12px',
                  width: '34px',
                  height: '34px',
                  borderRadius: '999px',
                  border: 'none',
                  background: '#f8f0e3',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={16} />
              </button>
              <img
                src={lightboxSrc}
                alt="Rishika memory"
                style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: '4px' }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
