'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playGo } from '@/lib/sounds';
import { t, type Lang } from '@/lib/i18n';

const COUNTDOWN_SEC = 5;

export default function CountdownScreen({
  lang,
  onFinish,
}: {
  lang: Lang;
  onFinish: () => void;
}) {
  const [n, setN] = useState(COUNTDOWN_SEC);
  const [showGo, setShowGo] = useState(false);

  useEffect(() => {
    if (n > 0) {
      const t = setTimeout(() => setN((prev) => prev - 1), 1000);
      return () => clearTimeout(t);
    }
    setShowGo(true);
    playGo();
    const t = setTimeout(onFinish, 800);
    return () => clearTimeout(t);
  }, [n, onFinish]);

  return (
    <div
      className="circle-screen"
      style={{
        background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)',
        boxShadow: 'inset 0 0 80px rgba(0,0,0,0.4)',
      }}
    >
      <AnimatePresence mode="wait">
        {!showGo ? (
          <motion.div
            key={n}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontSize: 'clamp(120px, 25vw, 280px)',
                fontWeight: 900,
                color: '#fff',
                textShadow: '0 0 40px rgba(255,255,255,0.5), 0 8px 32px rgba(0,0,0,0.5)',
                lineHeight: 1,
              }}
            >
              {n}
            </span>
          </motion.div>
        ) : (
          <motion.div
            key="go"
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontSize: 'clamp(80px, 18vw, 180px)',
                fontWeight: 900,
                color: '#f39c12',
                textShadow: '0 0 60px rgba(243,156,18,0.8), 0 8px 32px rgba(0,0,0,0.5)',
                lineHeight: 1,
              }}
            >
              {t(lang, 'go')}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
