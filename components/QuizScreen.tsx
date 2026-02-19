'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Sport, QuizQuestion } from '@/data/sports';
import { getQuestionText, getQuestionOptions } from '@/data/quizTranslations';
import { t, getSportName, type Lang } from '@/lib/i18n';
import { playClick, playWrong } from '@/lib/sounds';

const ANSWER_SEC = 10;
const TIMEOUT_SHOW_MS = 1200;

export default function QuizScreen({
  lang,
  sport,
  question,
  questionIndex,
  totalQuestions,
  selectedOption,
  onSelectOption,
  onNext,
  isRevealed,
}: {
  lang: Lang;
  sport: Sport;
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  selectedOption: number | null;
  onSelectOption: (index: number) => void;
  onNext: (overrideAnswer?: number) => void;
  isRevealed: boolean;
}) {
  const correctIndex = question.correctIndex;
  const [timeLeft, setTimeLeft] = useState(ANSWER_SEC);
  const [timedOut, setTimedOut] = useState(false);
  const timeoutHandled = useRef(false);

  const questionText = getQuestionText(question.id, lang, question.question);
  const options = getQuestionOptions(question.id, lang, question.options);
  const sportName = getSportName(lang, sport.id);

  useEffect(() => {
    if (isRevealed || timedOut) return;
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [questionIndex, isRevealed, timedOut]);

  useEffect(() => {
    if (timeLeft === 0 && !isRevealed && !timedOut && !timeoutHandled.current) {
      timeoutHandled.current = true;
      setTimedOut(true);
      playWrong();
    }
  }, [timeLeft, isRevealed, timedOut]);

  useEffect(() => {
    if (timedOut) {
      const t = setTimeout(() => {
        onNext(-1);
      }, TIMEOUT_SHOW_MS);
      return () => clearTimeout(t);
    }
  }, [timedOut, onNext]);

  useEffect(() => {
    setTimeLeft(ANSWER_SEC);
    setTimedOut(false);
    timeoutHandled.current = false;
  }, [questionIndex]);

  /* Nakon odgovora: automatski prelazak na sledeće pitanje posle 4 sekunde (ili ranije ako korisnik klikne Dalje) */
  useEffect(() => {
    if (!isRevealed || timedOut) return;
    const t = setTimeout(() => onNext(), 4000);
    return () => clearTimeout(t);
  }, [isRevealed, timedOut, onNext]);

  const handleOptionClick = (idx: number) => {
    if (isRevealed || timedOut) return;
    playClick();
    onSelectOption(idx);
  };

  const showRevealed = isRevealed && !timedOut;

  return (
    <motion.div
      className="circle-screen quiz-screen"
      style={{ background: sport.bgStyle, boxShadow: 'inset 0 0 80px rgba(0,0,0,0.08)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Efekt pozadine - blaga animacija */}
      <div className="quiz-bg-glow" aria-hidden />

      {/* Progress traka na vrhu */}
      <div
        className="quiz-progress-bar"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: 'rgba(0,0,0,0.2)',
          zIndex: 5,
        }}
      >
        <motion.div
          style={{
            height: '100%',
            background: 'rgba(255,255,255,0.7)',
            borderRadius: '0 2px 2px 0',
          }}
          initial={{ width: '0%' }}
          animate={{ width: `${((questionIndex + 1) / totalQuestions) * 100}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(0,0,0,0.35)',
          padding: '8px 20px',
          borderRadius: 999,
          color: '#fff',
          fontSize: 16,
          fontWeight: 700,
          zIndex: 2,
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        }}
      >
        {sport.icon} {sportName}
      </div>

      <div
        style={{
          position: 'absolute',
          top: 52,
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'rgba(255,255,255,0.9)',
          fontSize: 14,
          zIndex: 2,
        }}
      >
        {t(lang, 'question')} {questionIndex + 1} {t(lang, 'of')} {totalQuestions}
      </div>

      {!isRevealed && !timedOut && (
        <div
          className={`quiz-timer-badge quiz-timer-${timeLeft >= 7 ? 'green' : timeLeft >= 3 ? 'orange' : 'red'}${timeLeft <= 2 ? ' quiz-timer-urgent' : ''}`}
          style={{
            position: 'absolute',
            top: 52,
            right: '22%',
            width: 52,
            height: 52,
            borderRadius: '50%',
            color: '#fff',
            fontSize: 24,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
            boxShadow: '0 4px 14px rgba(0,0,0,0.35)',
          }}
        >
          {timeLeft}
        </div>
      )}

      {/* X overlay kada istekne vreme */}
      <AnimatePresence>
        {timedOut && (
          <motion.div
            className="quiz-timeout-overlay"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(0,0,0,0.5)',
              zIndex: 10,
            }}
          >
            <span
              style={{
                fontSize: 'clamp(100px, 22vw, 200px)',
                fontWeight: 900,
                color: '#e74c3c',
                textShadow: '0 0 40px rgba(231,76,60,0.8), 0 4px 20px rgba(0,0,0,0.5)',
                lineHeight: 1,
              }}
            >
              ✕
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '88px 40px 40px', width: '100%' }}>
        <AnimatePresence mode="wait">
          <motion.p
            key={question.id}
            className="quiz-question-text"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.35 }}
          >
            {questionText}
          </motion.p>
        </AnimatePresence>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          {options.map((opt, idx) => {
            let stateClass = '';
            if (showRevealed) {
              if (idx === correctIndex) stateClass = 'correct';
              else if (selectedOption === idx) stateClass = 'wrong';
            } else if (selectedOption === idx) stateClass = 'selected';

            return (
              <motion.button
                key={idx}
                className={`answer-btn ${stateClass}`}
                onClick={() => handleOptionClick(idx)}
                disabled={showRevealed || timedOut}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + idx * 0.06 }}
                whileHover={!showRevealed && !timedOut ? { scale: 1.02 } : {}}
                whileTap={!showRevealed && !timedOut ? { scale: 0.98 } : {}}
              >
                <span style={{ marginRight: 8, fontWeight: 700 }}>{String.fromCharCode(65 + idx)}.</span> {opt}
              </motion.button>
            );
          })}
        </div>

        {showRevealed && (
          <motion.button
            style={{
              marginTop: 24,
              padding: '12px 32px',
              fontSize: 18,
              fontWeight: 700,
              border: 'none',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.95)',
              color: sport.color,
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => { playClick(); onNext(); }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            {t(lang, 'next')}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
