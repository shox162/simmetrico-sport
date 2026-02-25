/**
 * Format koji se upisuje u QR na ekranu rezultata (sport + rezultat).
 * Kad učitamo QR u Sport Factory zoni, parsiramo ovaj JSON.
 */
export interface QuizResultPayload {
  sport: string;
  score: number;
  correct: number;
  total: number;
}

const PAYLOAD_KEYS: (keyof QuizResultPayload)[] = ['sport', 'score', 'correct', 'total'];

export function parseQuizResultPayload(raw: string): QuizResultPayload | null {
  try {
    const data = JSON.parse(raw) as unknown;
    if (!data || typeof data !== 'object') return null;
    const o = data as Record<string, unknown>;
    if (!PAYLOAD_KEYS.every((k) => k in o)) return null;
    const sport = String(o.sport);
    const score = Number(o.score);
    const correct = Number(o.correct);
    const total = Number(o.total);
    if (!Number.isFinite(score) || !Number.isFinite(correct) || !Number.isFinite(total) || total < 1) return null;
    return { sport, score, correct, total };
  } catch {
    return null;
  }
}
