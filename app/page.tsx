'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import HomeScreen from '@/components/HomeScreen';
import CountdownScreen from '@/components/CountdownScreen';
import QuizScreen from '@/components/QuizScreen';
import ResultsScreen from '@/components/ResultsScreen';
import ScanQRScreen from '@/components/ScanQRScreen';
import ScannedResultScreen from '@/components/ScannedResultScreen';
import { SPORTS, type SportId } from '@/data/sports';
import { type Lang } from '@/lib/i18n';
import { PLAY_TOGETHER_BASE_URL } from '@/lib/config';
import type { QuizResultPayload } from '@/lib/qrResult';

type Phase = 'home' | 'countdown' | 'quiz' | 'results' | 'scan' | 'scannedResult';

const ROUND_SIZE = 960;

const SESSION_STORAGE_KEY = 'play_together_session_id';

function QuizPageContent() {
  const searchParams = useSearchParams();
  const [phase, setPhase] = useState<Phase>('home');
  const [lang, setLang] = useState<Lang>('sr');
  const [selectedSportId, setSelectedSportId] = useState<SportId | null>(null);
  const [sessionId, setSessionId] = useState<string>('');

  useEffect(() => {
    const fromUrl = searchParams.get('session_id');
    if (fromUrl) {
      setSessionId(fromUrl);
      try {
        localStorage.setItem(SESSION_STORAGE_KEY, fromUrl);
      } catch (_) {}
      return;
    }
    try {
      const fromStorage = localStorage.getItem(SESSION_STORAGE_KEY) || sessionStorage.getItem(SESSION_STORAGE_KEY) || '';
      setSessionId(fromStorage);
    } catch (_) {}
  }, [searchParams]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [scannedPayload, setScannedPayload] = useState<QuizResultPayload | null>(null);

  const sport = selectedSportId
    ? (SPORTS.find((s) => s.id === selectedSportId) || null)
    : null;
  const questions = sport ? sport.questions : [];
  const currentQuestion = questions[questionIndex] || null;
  const totalQuestions = questions.length;

  const correctCount = answers.filter((a, i) => a === questions[i]?.correctIndex).length;

  const goNext = useCallback((overrideAnswer?: number) => {
    const answer = overrideAnswer !== undefined ? overrideAnswer : (selectedOption ?? -1);
    if (currentQuestion) {
      setAnswers((prev) => [...prev, answer]);
    }
    setSelectedOption(null);
    setRevealed(false);
    if (questionIndex + 1 >= totalQuestions) {
      setPhase('results');
    } else {
      setQuestionIndex((i) => i + 1);
    }
  }, [currentQuestion, selectedOption, questionIndex, totalQuestions]);

  useEffect(() => {
    if (selectedOption !== null && !revealed) {
      const t = setTimeout(() => setRevealed(true), 400);
      return () => clearTimeout(t);
    }
  }, [selectedOption, revealed]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen?.();
        }
      }
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        if (document.fullscreenElement) {
          document.exitFullscreen?.();
        } else if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(() => {});
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const goFullscreen = () => {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    };
    const t = setTimeout(goFullscreen, 300);
    return () => clearTimeout(t);
  }, []);

  const handleStart = () => {
    if (!selectedSportId) return;
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    setPhase('countdown');
    setQuestionIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setRevealed(false);
  };

  const handleCountdownFinish = () => {
    setPhase('quiz');
  };

  const handleRestart = () => {
    setPhase('home');
    setSelectedSportId(null);
    setQuestionIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setRevealed(false);
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        width: '100%',
        maxWidth: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#1a1a1a',
        padding: 0,
      }}
    >
      <div
        className="round-viewport"
        style={{
          width: ROUND_SIZE,
          height: ROUND_SIZE,
          aspectRatio: '1',
          flexShrink: 0,
        }}
      >
        <AnimatePresence mode="wait">
          {phase === 'home' && (
            <motion.div
              key="home"
              style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <HomeScreen
                lang={lang}
                onLangChange={setLang}
                selectedSportId={selectedSportId}
                onStart={handleStart}
                onSportSelect={(id) => setSelectedSportId(id)}
                onScanQR={() => setPhase('scan')}
              />
            </motion.div>
          )}
          {phase === 'countdown' && sport && (
            <motion.div
              key="countdown"
              style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <CountdownScreen lang={lang} onFinish={handleCountdownFinish} />
            </motion.div>
          )}
          {phase === 'quiz' && sport && currentQuestion && (
            <motion.div
              key={`quiz-${currentQuestion.id}`}
              style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
            >
              <QuizScreen
                lang={lang}
                sport={sport}
                question={currentQuestion}
                questionIndex={questionIndex}
                totalQuestions={totalQuestions}
                selectedOption={selectedOption}
                onSelectOption={setSelectedOption}
                onNext={(overrideAnswer?: number) => goNext(overrideAnswer)}
                isRevealed={revealed}
              />
            </motion.div>
          )}
          {phase === 'results' && sport && (
            <motion.div
              key="results"
              style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <ResultsScreen
                lang={lang}
                sport={sport}
                correctCount={correctCount}
                totalCount={totalQuestions}
                onRestart={handleRestart}
                sessionId={sessionId || undefined}
                playTogetherBaseUrl={PLAY_TOGETHER_BASE_URL || undefined}
              />
            </motion.div>
          )}
          {phase === 'scan' && (
            <motion.div
              key="scan"
              style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ScanQRScreen
                lang={lang}
                onScanned={(payload) => {
                  setScannedPayload(payload);
                  setPhase('scannedResult');
                }}
                onBack={() => setPhase('home')}
              />
            </motion.div>
          )}
          {phase === 'scannedResult' && scannedPayload && (
            <motion.div
              key="scannedResult"
              style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ScannedResultScreen
                lang={lang}
                payload={scannedPayload}
                onBack={() => {
                  setScannedPayload(null);
                  setPhase('home');
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

const ROUND_SIZE_FALLBACK = 960;

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <main
          style={{
            minHeight: '100vh',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#1a1a1a',
          }}
        >
          <div
            className="round-viewport"
            style={{
              width: ROUND_SIZE_FALLBACK,
              height: ROUND_SIZE_FALLBACK,
              aspectRatio: '1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255,255,255,0.6)',
              fontSize: 18,
            }}
          >
            …
          </div>
        </main>
      }
    >
      <QuizPageContent />
    </Suspense>
  );
}
