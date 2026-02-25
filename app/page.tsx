import { Suspense } from 'react';
import QuizClient from './QuizClient';

const ROUND_SIZE = 960;

function QuizFallback() {
  return (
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
          width: ROUND_SIZE,
          height: ROUND_SIZE,
          aspectRatio: '1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'rgba(255,255,255,0.5)',
          fontSize: 20,
        }}
      >
        …
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<QuizFallback />}>
      <QuizClient />
    </Suspense>
  );
}
