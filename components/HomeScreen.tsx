'use client';

import { SPORTS, type SportId } from '@/data/sports';
import { t, LANG_LABELS, getSportName, type Lang } from '@/lib/i18n';
import { playClick, playDial } from '@/lib/sounds';
import FlagIcon from '@/components/FlagIcon';

const SEGMENT_ANGLE = 360 / 6;

export default function HomeScreen({
  lang,
  onLangChange,
  selectedSportId,
  onStart,
  onSportSelect,
  onScanQR,
}: {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  selectedSportId: SportId | null;
  onStart: () => void;
  onSportSelect: (id: SportId) => void;
  onScanQR: () => void;
}) {
  const canStart = !!selectedSportId;

  const handleSportClick = (id: SportId) => {
    playDial();
    onSportSelect(id);
  };

  const handleStartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (canStart) {
      playClick();
      onStart();
    }
  };

  return (
    <div
      className="circle-screen home-screen"
      style={{
        background: 'linear-gradient(180deg, #fdf8f0 0%, #f0e6d8 100%)',
      }}
    >
      {/* Idle ukrasi - plutajući krugovi */}
      <div className="idle-decorations" aria-hidden>
        <span className="idle-dot idle-dot-1" />
        <span className="idle-dot idle-dot-2" />
        <span className="idle-dot idle-dot-3" />
        <span className="idle-dot idle-dot-4" />
        <span className="idle-dot idle-dot-5" />
        <span className="idle-dot idle-dot-6" />
      </div>

      {/* Izbor jezika - polukružno sa leve strane, zastave */}
      <div className="lang-arc" aria-label="Izbor jezika">
        <span className="lang-arc-label">
          {lang === 'sr' && 'Jezik'}
          {lang === 'en' && 'Lang'}
          {lang === 'it' && 'Lingua'}
        </span>
        {(['sr', 'en', 'it'] as const).map((l) => (
          <span key={l} className="lang-arc-btn-wrap">
            <span className="lang-arc-tooltip" aria-hidden="true">
              {LANG_LABELS[l].name}
            </span>
            <button
              type="button"
              className={`lang-arc-btn ${lang === l ? 'lang-arc-btn-active' : ''}`}
              onClick={() => {
                playClick();
                onLangChange(l);
              }}
              title={LANG_LABELS[l].name}
            >
              <span className="lang-arc-flag">
                <FlagIcon lang={l} size={44} />
              </span>
              <span className="lang-arc-short">{LANG_LABELS[l].short}</span>
            </button>
          </span>
        ))}
      </div>

      {/* Naslov - niže da ne izlazi iz kruga */}
      <h1
        style={{
          position: 'absolute',
          top: '12%',
          left: '50%',
          right: 0,
          width: '86%',
          marginLeft: '-43%',
          textAlign: 'center',
          fontSize: 'clamp(14px, 2.2vw, 24px)',
          fontWeight: 800,
          color: '#2c3e50',
          zIndex: 2,
          textShadow: '0 2px 8px rgba(255,255,255,0.8)',
          lineHeight: 1.2,
        }}
      >
        {t(lang, 'title')}
      </h1>
      <p
        style={{
          position: 'absolute',
          top: '17%',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontSize: 'clamp(16px, 2.4vw, 26px)',
          fontWeight: 600,
          color: '#5d6d7e',
          zIndex: 2,
        }}
      >
        {t(lang, 'subtitle')}
      </p>

      {/* Prsten koji se vrti oko točkića */}
      <div
        className="home-wheel-orbit"
        style={{
          position: 'absolute',
          left: '20.5%',
          top: '20.5%',
          width: '59%',
          height: '59%',
          borderRadius: '50%',
          border: '3px dashed rgba(125, 60, 152, 0.35)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Točkić - spiner koji se vrti */}
      <div
        className="home-wheel-wrap"
        style={{
          position: 'absolute',
          left: '22.9%',
          top: '22.9%',
          width: '54.2%',
          height: '54.2%',
          borderRadius: '50%',
          overflow: 'hidden',
          zIndex: 1,
          boxShadow: '0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.2)',
        }}
      >
        <div className="home-wheel-spin">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 520 520"
            style={{ transform: 'rotate(-90deg)', display: 'block' }}
          >
          {SPORTS.map((sport, i) => {
            const startAngle = (i * SEGMENT_ANGLE * Math.PI) / 180;
            const endAngle = ((i + 1) * SEGMENT_ANGLE * Math.PI) / 180;
            const r = 260;
            const x1 = 260 + r * Math.cos(startAngle);
            const y1 = 260 + r * Math.sin(startAngle);
            const x2 = 260 + r * Math.cos(endAngle);
            const y2 = 260 + r * Math.sin(endAngle);
            const large = SEGMENT_ANGLE > 180 ? 1 : 0;
            const d = `M 260 260 L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
            return (
              <path
                key={sport.id}
                d={d}
                fill={sport.color}
                style={{ cursor: 'pointer' }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleSportClick(sport.id);
                }}
              />
            );
          })}
        </svg>
        </div>
      </div>

      {/* Ikonice sportova */}
      {SPORTS.map((sport, i) => {
        const angle = -90 + (i + 0.5) * SEGMENT_ANGLE;
        const rad = (angle * Math.PI) / 180;
        const dist = 165;
        const cx = 260 + dist * Math.cos(rad);
        const cy = 260 + dist * Math.sin(rad);
        const iconSize = 82;
        const leftPct = 22.9 + ((cx - iconSize / 2) / 520) * 54.2;
        const topPct = 22.9 + ((cy - iconSize / 2) / 520) * 54.2;
        const isSelected = selectedSportId === sport.id;
        return (
          <div
            key={sport.id}
            role="button"
            tabIndex={0}
            className={`home-sport-icon home-sport-icon-wrap ${isSelected ? 'home-sport-icon-selected' : ''}`}
            style={{
              position: 'absolute',
              left: `${leftPct}%`,
              top: `${topPct}%`,
              width: '9.2%',
              height: '9.2%',
              minWidth: 68,
              minHeight: 68,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'clamp(30px, 4.2vw, 50px)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.2), 0 2px 4px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              zIndex: 2,
              color: sport.color,
            }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleSportClick(sport.id);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSportClick(sport.id);
              }
            }}
            title={getSportName(lang, sport.id)}
          >
            <span className="home-sport-tooltip" aria-hidden="true">
              {getSportName(lang, sport.id)}
            </span>
            {sport.icon}
          </div>
        );
      })}

      {/* Centralno START dugme - puls kada je aktivan */}
      <button
        type="button"
        className={canStart ? 'home-start-btn home-start-btn-ready' : 'home-start-btn'}
        onClick={handleStartClick}
        style={{
          position: 'absolute',
          left: '42.7%',
          top: '42.7%',
          width: '14.6%',
          height: '14.6%',
          minWidth: 80,
          minHeight: 80,
          borderRadius: '50%',
          border: 'none',
          background: canStart
            ? 'linear-gradient(145deg, #a569bd 0%, #7d3c98 50%, #5b2c6f 100%)'
            : 'linear-gradient(145deg, #95a5a6 0%, #7f8c8d 50%, #5d6d7e 100%)',
          color: '#fff',
          fontSize: 'clamp(14px, 2vw, 24px)',
          fontWeight: 800,
          cursor: canStart ? 'pointer' : 'default',
          zIndex: 3,
          boxShadow: canStart
            ? '0 0 0 6px rgba(255,255,255,0.4), 0 8px 32px rgba(125,60,152,0.5), 0 4px 16px rgba(0,0,0,0.2)'
            : '0 4px 16px rgba(0,0,0,0.2)',
        }}
      >
        {t(lang, 'start')}
      </button>
      {!canStart && (
        <span
          className="choose-sport-hint"
          style={{
            position: 'absolute',
            bottom: '10%',
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: 'clamp(18px, 2.8vw, 28px)',
            fontWeight: 700,
            color: 'rgba(0,0,0,0.65)',
            zIndex: 2,
          }}
        >
          {t(lang, 'chooseSport')}
        </span>
      )}

      {/* Učitaj QR rezultat – Sport Factory zona */}
      <button
        type="button"
        onClick={() => { playClick(); onScanQR(); }}
        style={{
          position: 'absolute',
          bottom: '4%',
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '10px 20px',
          fontSize: 'clamp(14px, 1.8vw, 18px)',
          fontWeight: 600,
          color: '#5d6d7e',
          background: 'rgba(255,255,255,0.85)',
          border: '2px solid rgba(93,109,126,0.4)',
          borderRadius: 999,
          cursor: 'pointer',
          zIndex: 2,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        {t(lang, 'loadQRResult')}
      </button>
    </div>
  );
}
