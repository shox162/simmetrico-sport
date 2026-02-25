'use client';

import { useMemo } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'framer-motion';
import type { Sport } from '@/data/sports';
import { t, getSportName, type Lang } from '@/lib/i18n';
import { playClick } from '@/lib/sounds';

const GAUGE_SIZE = 320;
const GAUGE_CX = GAUGE_SIZE / 2;
const GAUGE_CY = GAUGE_SIZE / 2;
const GAUGE_R = 130;
const MIN_ANGLE = -135;
const MAX_ANGLE = 135;

function percentToAngle(percent: number) {
  return MIN_ANGLE + (percent / 100) * (MAX_ANGLE - MIN_ANGLE);
}

export default function ResultsScreen({
  lang,
  sport,
  correctCount,
  totalCount,
  onRestart,
}: {
  lang: Lang;
  sport: Sport;
  correctCount: number;
  totalCount: number;
  onRestart: () => void;
  sessionId?: string;
  playTogetherBaseUrl?: string;
}) {
  const percent = totalCount ? Math.round((correctCount / totalCount) * 100) : 0;
  const targetAngle = percentToAngle(percent);

  /** QR kod sadrži samo sirove podatke: izabrani sport i rezultat (bez URL-a). */
  const qrPayload = useMemo(() => {
    const payload = {
      sport: sport.id,
      score: percent,
      correct: correctCount,
      total: totalCount,
    };
    return JSON.stringify(payload);
  }, [sport.id, percent, correctCount, totalCount]);

  const face = percent >= 80 ? '😄' : percent >= 50 ? '😐' : '😢';
  const gaugeColor = percent >= 80 ? '#27ae60' : percent >= 50 ? '#f39c12' : '#e74c3c';

  return (
    <motion.div
      className="circle-screen"
      style={{
        background: percent >= 80
          ? 'linear-gradient(180deg, #1e8449 0%, #0d3d1a 100%)'
          : percent >= 50
            ? 'linear-gradient(180deg, #5dade2 0%, #1a5276 100%)'
            : 'linear-gradient(180deg, #922b21 0%, #4a1c1c 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.p
        style={{
          position: 'absolute',
          top: 32,
          left: 0,
          right: 0,
          textAlign: 'center',
          color: 'rgba(255,255,255,0.95)',
          fontSize: 22,
          fontWeight: 700,
        }}
        initial={{ y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {t(lang, 'result')} – {getSportName(lang, sport.id)}
      </motion.p>

      {/* Gauge */}
      <motion.div
        style={{
          width: GAUGE_SIZE,
          height: GAUGE_SIZE,
          position: 'relative',
          marginTop: 20,
        }}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <svg width={GAUGE_SIZE} height={GAUGE_SIZE} viewBox={`0 0 ${GAUGE_SIZE} ${GAUGE_SIZE}`}>
          {/* Background arc */}
          <path
            d={`M ${GAUGE_CX + GAUGE_R * Math.cos((MIN_ANGLE * Math.PI) / 180)} ${GAUGE_CY + GAUGE_R * Math.sin((MIN_ANGLE * Math.PI) / 180)} A ${GAUGE_R} ${GAUGE_R} 0 0 1 ${GAUGE_CX + GAUGE_R * Math.cos((MAX_ANGLE * Math.PI) / 180)} ${GAUGE_CY + GAUGE_R * Math.sin((MAX_ANGLE * Math.PI) / 180)}`}
            fill="none"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="24"
            strokeLinecap="round"
          />
          {/* Colored segments */}
          <path
            d={`M ${GAUGE_CX + GAUGE_R * Math.cos((MIN_ANGLE * Math.PI) / 180)} ${GAUGE_CY + GAUGE_R * Math.sin((MIN_ANGLE * Math.PI) / 180)} A ${GAUGE_R} ${GAUGE_R} 0 0 1 ${GAUGE_CX + GAUGE_R * Math.cos((-45 * Math.PI) / 180)} ${GAUGE_CY + GAUGE_R * Math.sin((-45 * Math.PI) / 180)}`}
            fill="none"
            stroke="#e74c3c"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d={`M ${GAUGE_CX + GAUGE_R * Math.cos((-45 * Math.PI) / 180)} ${GAUGE_CY + GAUGE_R * Math.sin((-45 * Math.PI) / 180)} A ${GAUGE_R} ${GAUGE_R} 0 0 1 ${GAUGE_CX + GAUGE_R * Math.cos((45 * Math.PI) / 180)} ${GAUGE_CY + GAUGE_R * Math.sin((45 * Math.PI) / 180)}`}
            fill="none"
            stroke="#f39c12"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d={`M ${GAUGE_CX + GAUGE_R * Math.cos((45 * Math.PI) / 180)} ${GAUGE_CY + GAUGE_R * Math.sin((45 * Math.PI) / 180)} A ${GAUGE_R} ${GAUGE_R} 0 0 1 ${GAUGE_CX + GAUGE_R * Math.cos((MAX_ANGLE * Math.PI) / 180)} ${GAUGE_CY + GAUGE_R * Math.sin((MAX_ANGLE * Math.PI) / 180)}`}
            fill="none"
            stroke="#27ae60"
            strokeWidth="22"
            strokeLinecap="round"
          />
          {/* Needle */}
          <motion.line
            x1={GAUGE_CX}
            y1={GAUGE_CY}
            x2={GAUGE_CX + (GAUGE_R - 20) * Math.cos((MIN_ANGLE * Math.PI) / 180)}
            y2={GAUGE_CY + (GAUGE_R - 20) * Math.sin((MIN_ANGLE * Math.PI) / 180)}
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
            animate={{
              x2: GAUGE_CX + (GAUGE_R - 20) * Math.cos((targetAngle * Math.PI) / 180),
              y2: GAUGE_CY + (GAUGE_R - 20) * Math.sin((targetAngle * Math.PI) / 180),
            }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          />
          <circle cx={GAUGE_CX} cy={GAUGE_CY} r={16} fill="white" />
        </svg>
        <motion.span
          style={{
            position: 'absolute',
            bottom: 8,
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: 36,
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: 'spring', stiffness: 300 }}
        >
          {face}
        </motion.span>
      </motion.div>

      <motion.p
        className="score-percent"
        style={{ marginTop: 16 }}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        {t(lang, 'yourScore')}: {percent}% {t(lang, 'correctAnswers')}
      </motion.p>
      <motion.p
        style={{ color: 'rgba(255,255,255,0.85)', fontSize: 18, marginTop: 8 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {correctCount} / {totalCount}
      </motion.p>

      {/* QR kod – skeniraj da se skor prikaže u profilu */}
      <motion.div
        style={{
          marginTop: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <p
          style={{
            color: 'rgba(255,255,255,0.95)',
            fontSize: 16,
            fontWeight: 600,
            textAlign: 'center',
            maxWidth: 320,
            lineHeight: 1.35,
          }}
        >
          {t(lang, 'scanQRToSeeScore')}
        </p>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
            borderRadius: 12,
            background: '#fff',
          }}
        >
          <QRCodeSVG
            value={qrPayload}
            size={200}
            level="M"
            includeMargin={false}
          />
        </div>
      </motion.div>

      <motion.button
        onClick={() => { playClick(); onRestart(); }}
        style={{
          marginTop: 32,
          padding: '16px 40px',
          fontSize: 20,
          fontWeight: 800,
          border: 'none',
          borderRadius: 999,
          background: 'rgba(255,255,255,0.95)',
          color: gaugeColor,
          cursor: 'pointer',
          boxShadow: '0 6px 24px rgba(0,0,0,0.25)',
        }}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        {t(lang, 'playAgain')}
      </motion.button>
    </motion.div>
  );
}
