/**
 * Base URL glavne aplikacije Play Together.
 * Koristi se za API QR slike i upis rezultata (exhibit=7 = sportski kviz).
 * Postavi u .env.local: NEXT_PUBLIC_PLAY_TOGETHER_URL=https://...
 */
export const PLAY_TOGETHER_BASE_URL =
  typeof process !== 'undefined' && process.env.NEXT_PUBLIC_PLAY_TOGETHER_URL
    ? process.env.NEXT_PUBLIC_PLAY_TOGETHER_URL.replace(/\/$/, '')
    : '';

export const QUIZ_EXHIBIT_ID = 7;
