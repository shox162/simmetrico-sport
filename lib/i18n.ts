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
    scanQRToSeeScore: 'Skeniraj QR kod – tvoj skor će se prikazati u profilu.',
    scoreInProfile: 'Rezultat će biti sačuvan u tvom profilu.',
    noQRHint: 'Pokreni kviz iz glavne aplikacije da dobiješ QR za rezultat u profilu.',
    loadQRResult: 'Učitaj QR rezultat',
    scanQRPrompt: 'Učitaj sliku sa QR kodom ili skeniraj kamerom',
    uploadImage: 'Učitaj sliku',
    scanWithCamera: 'Skeniraj kamerom',
    back: 'Nazad',
    scannedResultTitle: 'Učitan rezultat',
    invalidQR: 'Nepoznat QR – nije rezultat kviza.',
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
    scanQRToSeeScore: 'Scan the QR code – your score will appear in your profile.',
    scoreInProfile: 'The result will be saved to your profile.',
    noQRHint: 'Open the quiz from the main app to get a QR code for your profile.',
    loadQRResult: 'Load QR result',
    scanQRPrompt: 'Upload image with QR code or scan with camera',
    uploadImage: 'Upload image',
    scanWithCamera: 'Scan with camera',
    back: 'Back',
    scannedResultTitle: 'Result loaded',
    invalidQR: 'Unknown QR – not a quiz result.',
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
    scanQRToSeeScore: 'Scansiona il codice QR – il tuo punteggio apparirà nel profilo.',
    scoreInProfile: 'Il risultato sarà salvato nel tuo profilo.',
    noQRHint: 'Apri il quiz dall\'app principale per ottenere il QR per il profilo.',
    loadQRResult: 'Carica risultato QR',
    scanQRPrompt: 'Carica immagine con codice QR o scansiona con fotocamera',
    uploadImage: 'Carica immagine',
    scanWithCamera: 'Scansiona con fotocamera',
    back: 'Indietro',
    scannedResultTitle: 'Risultato caricato',
    invalidQR: 'QR non riconosciuto – non è un risultato del quiz.',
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
