import React, { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SnowCanvas from './components/SnowCanvas';
import CursorSparkle from './components/CursorSparkle';
import OpeningScene from './components/OpeningScene';
import TemperatureScene from './components/TemperatureScene';
import PhotoGallery from './components/PhotoGallery';
import LoveLetter from './components/LoveLetter';
import ComplimentMachine from './components/ComplimentMachine';
import ComfortCorner from './components/ComfortCorner';
import LittleBoutiqueScene from './components/LittleBoutique/LittleBoutiqueScene';
import KhoGayeScene from './components/KhoGaye/KhoGayeScene';
import FinalScene from './components/FinalScene';
import FloatingControls from './components/FloatingControls';
import { winterAudio } from './utils/winterAudio';
import { khoGayeAudio } from './components/KhoGaye/KhoGayeAudioEngine';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [petalMode, setPetalMode] = useState(false);
  const [swirlMode, setSwirlMode] = useState(false);
  const [burstSignal, setBurstSignal] = useState(0);
  const [foundSurprises, setFoundSurprises] = useState([]);
  const [khoGayePlaying, setKhoGayePlaying] = useState(false);
  const [keepKhoGayePlaying, setKeepKhoGayePlaying] = useState(true);

  const registerSurprise = useCallback((id) => {
    setFoundSurprises((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const triggerSnowBurst = useCallback(() => {
    setBurstSignal((s) => s + 1);
  }, []);

  const handleEnterCottage = () => {
    setSwirlMode(true);
    setHasEntered(true);
    const started = winterAudio.start();
    if (started) setIsPlaying(true);
    setTimeout(() => setSwirlMode(false), 2200);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleToggleAudio = () => {
    const playing = winterAudio.toggle();
    setIsPlaying(playing);
    if (playing && khoGayePlaying) {
      khoGayeAudio.pause();
      setKhoGayePlaying(false);
    }
  };

  const handleKhoGayeStart = () => {
    if (isPlaying) {
      winterAudio.stop();
      setIsPlaying(false);
    }
  };

  const handleToggleKhoGayeMini = async () => {
    if (khoGayePlaying) {
      khoGayeAudio.pause();
      setKhoGayePlaying(false);
    } else {
      handleKhoGayeStart();
      try {
        await khoGayeAudio.play();
        setKhoGayePlaying(true);
      } catch {
        // ignore
      }
    }
  };

  const handleFinalHug = () => {
    setPetalMode(true);
    triggerSnowBurst();
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%' }}>
      {/* Environmental Snowfall / Pink Petals */}
      <SnowCanvas
        petalMode={petalMode}
        burstSignal={burstSignal}
        swirlMode={swirlMode}
      />

      {/* Delicate Snowflake Cursor Follower */}
      <CursorSparkle />

      {/* Opening Scene — Her Little Winter World */}
      <OpeningScene
        hasEntered={hasEntered}
        onEnter={handleEnterCottage}
        onSurprise={registerSurprise}
      />

      {/* Inside the Cottage: Full Romantic Storybook Experience */}
      <AnimatePresence>
        {hasEntered && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            {/* Subtle Welcome Header inside */}
            <header
              style={{
                padding: '2.25rem 1.25rem 0.5rem',
                textAlign: 'center',
                background: '#dceaf5',
              }}
            >
              <p
                className="font-serif"
                style={{
                  fontSize: 'clamp(1.15rem, 2.5vw, 1.45rem)',
                  fontStyle: 'italic',
                  color: '#5f525c',
                }}
              >
                “A warm little place for my favourite cold girl.”
              </p>
              <p
                style={{
                  marginTop: '0.35rem',
                  fontSize: '0.8rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#8d6c78',
                }}
              >
                Welcome inside, Rishika ♡
              </p>
            </header>

            <TemperatureScene onWarmthBurst={triggerSnowBurst} />

            <PhotoGallery
              onSurprise={registerSurprise}
              onSnowBurst={triggerSnowBurst}
            />

            <LoveLetter />

            <ComplimentMachine onSurprise={registerSurprise} />

            <ComfortCorner
              onSurprise={registerSurprise}
              onSnowBurst={triggerSnowBurst}
            />

            <LittleBoutiqueScene onSnowBurst={triggerSnowBurst} />

            <KhoGayeScene
              onSongStart={handleKhoGayeStart}
              keepPlaying={keepKhoGayePlaying}
              onToggleKeepPlaying={() => setKeepKhoGayePlaying((v) => !v)}
              isPlayingExternal={khoGayePlaying}
              onPlayStateChange={setKhoGayePlaying}
            />

            <FinalScene onHug={handleFinalHug} />
          </motion.main>
        )}
      </AnimatePresence>

      {/* Floating Audio & Surprises Controls */}
      <FloatingControls
        showControls={hasEntered}
        isPlaying={isPlaying}
        onToggleAudio={handleToggleAudio}
        foundSurprises={foundSurprises}
        khoGayePlaying={khoGayePlaying}
        onToggleKhoGaye={handleToggleKhoGayeMini}
      />
    </div>
  );
}
