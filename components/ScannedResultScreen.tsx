'use client';

import { motion } from 'framer-motion';
import { t, getSportName, type Lang } from '@/lib/i18n';
import { playClick } from '@/lib/sounds';
import type { QuizResultPayload } from '@/lib/qrResult';

export default function ScannedResultScreen({
  lang,
  payload,
  onBack,
}: {
  lang: Lang;
  payload: QuizResultPayload;
  onBack: () => void;
}) {
  const { sport: sportId, score, correct, total } = payload;
  const sportName = getSportName(lang, sportId);

  return (
    <motion.div
      className="circle-screen"
      style={{
        background: 'linear-gradient(180deg, #1e8449 0%, #0d3d1a 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.p
        style={{
          color: 'rgba(255,255,255,0.95)',
          fontSize: 20,
          fontWeight: 700,
          marginBottom: 24,
          textAlign: 'center',
        }}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {t(lang, 'scannedResultTitle')}
      </motion.p>

      <motion.p
        style={{
          color: 'rgba(255,255,255,0.9)',
          fontSize: 28,
          fontWeight: 800,
          marginBottom: 8,
          textAlign: 'center',
        }}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {sportName}
      </motion.p>

      <motion.p
        style={{
          color: 'rgba(255,255,255,0.95)',
          fontSize: 48,
          fontWeight: 800,
          marginBottom: 8,
        }}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {score}%
      </motion.p>

      <motion.p
        style={{
          color: 'rgba(255,255,255,0.85)',
          fontSize: 20,
          marginBottom: 32,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {correct} / {total} {t(lang, 'correctAnswers')}
      </motion.p>

      <motion.button
        onClick={() => { playClick(); onBack(); }}
        style={{
          padding: '16px 40px',
          fontSize: 20,
          fontWeight: 800,
          border: 'none',
          borderRadius: 999,
          background: 'rgba(255,255,255,0.95)',
          color: '#1e8449',
          cursor: 'pointer',
          boxShadow: '0 6px 24px rgba(0,0,0,0.25)',
        }}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        {t(lang, 'back')}
      </motion.button>
    </motion.div>
  );
}
