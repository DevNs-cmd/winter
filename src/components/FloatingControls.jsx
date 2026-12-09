import React from 'react';
import { Volume2, VolumeX, Sparkles, Music } from 'lucide-react';
import { SURPRISE_ITEMS } from '../data/content';

export default function FloatingControls({
  isPlaying,
  onToggleAudio,
  foundSurprises,
  showControls,
  khoGayePlaying,
  onToggleKhoGaye,
}) {
  if (!showControls) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '1.1rem',
        right: '1.1rem',
        zIndex: 70,
        display: 'flex',
        alignItems: 'center',
        gap: '0.55rem',
        flexWrap: 'wrap',
        justifyContent: 'flex-end',
      }}
    >
      {/* Floating Kho Gaye Mini-Control when playing */}
      {khoGayePlaying && (
        <button
          type="button"
          onClick={onToggleKhoGaye}
          title="Pause Kho Gaye"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.52rem 0.9rem',
            borderRadius: '999px',
            background: 'rgba(42, 27, 21, 0.92)',
            border: '1px solid rgba(217, 185, 132, 0.55)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.28)',
            fontSize: '0.8rem',
            color: '#f8efe2',
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          <Music size={14} color="#d9b984" />
          <span>Our Song • Pause</span>
        </button>
      )}

      {/* Hidden Surprises Counter Pill */}
      <div
        title="Hidden little surprises scattered across your winter world"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.52rem 0.9rem',
          borderRadius: '999px',
          background: 'rgba(255, 253, 249, 0.86)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(214, 178, 119, 0.45)',
          boxShadow: '0 8px 24px rgba(44, 36, 43, 0.12)',
          fontSize: '0.8rem',
          color: '#5a4942',
          fontWeight: 500,
        }}
      >
        <Sparkles size={14} color="#d97c93" />
        <span>
          {foundSurprises.length} / {SURPRISE_ITEMS.length} surprises
        </span>
      </div>

      {/* Winter Piano Audio Toggle Button */}
      <button
        type="button"
        onClick={onToggleAudio}
        aria-label={isPlaying ? 'Mute winter music' : 'Play winter music'}
        title={isPlaying ? 'Mute ambient music' : 'Play ambient winter music'}
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '999px',
          border: '1px solid rgba(214, 178, 119, 0.45)',
          background: 'rgba(255, 253, 249, 0.88)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 8px 24px rgba(44, 36, 43, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: isPlaying ? '#d97c93' : '#635761',
        }}
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
    </div>
  );
}
