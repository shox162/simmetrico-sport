'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { t, type Lang } from '@/lib/i18n';
import { playClick } from '@/lib/sounds';
import { parseQuizResultPayload, type QuizResultPayload } from '@/lib/qrResult';

const READER_DIV_ID = 'sport-quiz-qr-reader';

export default function ScanQRScreen({
  lang,
  onScanned,
  onBack,
}: {
  lang: Lang;
  onScanned: (payload: QuizResultPayload) => void;
  onBack: () => void;
}) {
  const [mode, setMode] = useState<'choose' | 'camera' | 'upload'>('choose');
  const [error, setError] = useState<string | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const scannerRef = useRef<InstanceType<typeof import('html5-qrcode').Html5Qrcode> | null>(null);
  const readerDivRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mode !== 'camera' || !readerDivRef.current) return;
    let mounted = true;
    const div = readerDivRef.current;
    const startCamera = async () => {
      try {
        const { Html5Qrcode } = await import('html5-qrcode');
        const scanner = new Html5Qrcode(READER_DIV_ID);
        if (!mounted) return;
        scannerRef.current = scanner;
        await scanner.start(
          { facingMode: 'environment' },
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (decodedText) => {
            const payload = parseQuizResultPayload(decodedText);
            if (payload) {
              playClick();
              scanner.stop().catch(() => {});
              scannerRef.current = null;
              onScanned(payload);
            }
          },
          () => {}
        );
        if (mounted) setCameraReady(true);
      } catch (e) {
        if (mounted) setError(String(e));
      }
    };
    startCamera();
    return () => {
      mounted = false;
      scannerRef.current?.stop().then(() => {
        scannerRef.current = null;
      }).catch(() => {});
    };
  }, [mode, onScanned]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError(null);
    try {
      const { Html5Qrcode } = await import('html5-qrcode');
      const scanner = new Html5Qrcode(READER_DIV_ID);
      const decodedText = await scanner.scanFile(file, false);
      const payload = parseQuizResultPayload(decodedText);
      if (payload) {
        playClick();
        onScanned(payload);
      } else {
        setError(t(lang, 'invalidQR'));
      }
    } catch (err) {
      setError(t(lang, 'invalidQR'));
    }
  };

  const handleBack = () => {
    playClick();
    if (mode === 'camera') {
      scannerRef.current?.stop().catch(() => {});
      scannerRef.current = null;
    }
    setMode('choose');
    setError(null);
    setCameraReady(false);
    onBack();
  };

  return (
    <motion.div
      className="circle-screen"
      style={{
        background: 'linear-gradient(180deg, #2c3e50 0%, #1a252f 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 24,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <h2
        style={{
          color: 'rgba(255,255,255,0.95)',
          fontSize: 22,
          fontWeight: 700,
          marginBottom: 8,
          textAlign: 'center',
        }}
      >
        {t(lang, 'loadQRResult')}
      </h2>
      <p
        style={{
          color: 'rgba(255,255,255,0.8)',
          fontSize: 16,
          marginBottom: 20,
          textAlign: 'center',
          maxWidth: 320,
        }}
      >
        {t(lang, 'scanQRPrompt')}
      </p>

      {mode === 'choose' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '14px 28px',
              fontSize: 18,
              fontWeight: 700,
              color: '#2c3e50',
              background: 'rgba(255,255,255,0.95)',
              borderRadius: 999,
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
            }}
          >
            <input
              type="file"
              accept="image/*"
              capture={undefined}
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            {t(lang, 'uploadImage')}
          </label>
          <button
            type="button"
            onClick={() => { playClick(); setMode('camera'); setError(null); }}
            style={{
              padding: '14px 28px',
              fontSize: 18,
              fontWeight: 700,
              color: '#fff',
              background: 'rgba(255,255,255,0.2)',
              border: '2px solid rgba(255,255,255,0.6)',
              borderRadius: 999,
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
            }}
          >
            {t(lang, 'scanWithCamera')}
          </button>
        </div>
      )}

      <div
        ref={readerDivRef}
        id={READER_DIV_ID}
        style={{
          display: mode === 'camera' ? 'block' : 'none',
          width: 'min(320px, 90vw)',
          marginBottom: 16,
        }}
      />

      {error && (
        <p
          style={{
            color: '#e74c3c',
            fontSize: 14,
            marginTop: 12,
            textAlign: 'center',
            maxWidth: 320,
          }}
        >
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleBack}
        style={{
          marginTop: 24,
          padding: '12px 32px',
          fontSize: 18,
          fontWeight: 700,
          color: 'rgba(255,255,255,0.95)',
          background: 'transparent',
          border: '2px solid rgba(255,255,255,0.5)',
          borderRadius: 999,
          cursor: 'pointer',
        }}
      >
        {t(lang, 'back')}
      </button>
    </motion.div>
  );
}
