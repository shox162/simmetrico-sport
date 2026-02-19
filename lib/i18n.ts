export type Lang = 'sr' | 'en' | 'it';

export const LANG_LABELS: Record<Lang, { flag: string; short: string; name: string }> = {
  sr: { flag: '🇷🇸', short: 'SRB', name: 'Srpski' },
  en: { flag: '🇬🇧', short: 'ENG', name: 'English' },
  it: { flag: '🇮🇹', short: 'ITA', name: 'Italiano' },
};

const TEXTS: Record<Lang, Record<string, string>> = {
  sr: {
    title: "AREA 7 | SPORT'S EVOLUTION ATLAS",
    subtitle: 'Koliko poznaješ sport?',
    chooseSport: 'Izaberi sport pa pritisni START',
    start: 'START',
    question: 'Pitanje',
    of: '/',
    next: 'Dalje →',
    result: 'Rezultat',
    yourScore: 'Tvoj rezultat',
    correctAnswers: 'tačnih odgovora',
    playAgain: 'Igraj ponovo',
    go: 'GO!',
    pressEsc: 'F = fullscreen  |  Esc = izlaz',
  },
  en: {
    title: "AREA 7 | SPORT'S EVOLUTION ATLAS",
    subtitle: 'How well do you know sports?',
    chooseSport: 'Choose a sport then press START',
    start: 'START',
    question: 'Question',
    of: '/',
    next: 'Next →',
    result: 'Result',
    yourScore: 'Your score',
    correctAnswers: 'correct answers',
    playAgain: 'Play again',
    go: 'GO!',
    pressEsc: 'F = fullscreen  |  Esc = exit',
  },
  it: {
    title: "AREA 7 | SPORT'S EVOLUTION ATLAS",
    subtitle: 'Quanto conosci lo sport?',
    chooseSport: 'Scegli uno sport e premi START',
    start: 'START',
    question: 'Domanda',
    of: '/',
    next: 'Avanti →',
    result: 'Risultato',
    yourScore: 'Il tuo punteggio',
    correctAnswers: 'risposte corrette',
    playAgain: 'Gioca di nuovo',
    go: 'VIA!',
    pressEsc: 'F = schermo intero  |  Esc = esci',
  },
};

export function t(lang: Lang, key: string): string {
  return TEXTS[lang][key] ?? TEXTS.sr[key] ?? key;
}

const SPORT_NAMES: Record<Lang, Record<string, string>> = {
  sr: { kosarka: 'Košarka', vaterpolo: 'Vaterpolo', odbojka: 'Odbojka', tenis: 'Tenis', rukomet: 'Rukomet', taekvondo: 'Taekvondo' },
  en: { kosarka: 'Basketball', vaterpolo: 'Water polo', odbojka: 'Volleyball', tenis: 'Tennis', rukomet: 'Handball', taekvondo: 'Taekwondo' },
  it: { kosarka: 'Pallacanestro', vaterpolo: 'Pallanuoto', odbojka: 'Pallavolo', tenis: 'Tennis', rukomet: 'Pallamano', taekvondo: 'Taekwondo' },
};

export function getSportName(lang: Lang, sportId: string): string {
  return SPORT_NAMES[lang]?.[sportId] ?? SPORT_NAMES.sr[sportId] ?? sportId;
}
