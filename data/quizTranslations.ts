import type { Lang } from '@/lib/i18n';

type Q = { q: string; o: [string, string, string, string] };

export const Q_EN: Record<string, Q> = {
  k1: { q: 'How many times has Serbia (Yugoslavia) won the Basketball World Championship?', o: ['3 times', '4 times', '5 times', '6 times'] },
  k2: { q: 'Which Serbian player won the NBA title with Denver Nuggets in 2023?', o: ['Bogdan Bogdanović', 'Nikola Jokić', 'Vasilije Micić', 'Boban Marjanović'] },
  k3: { q: 'In which city is the "Aleksandar Nikolić" arena?', o: ['Novi Sad', 'Niš', 'Belgrade', 'Subotica'] },
  k4: { q: 'Which player wore jersey number 15 for Serbia at EuroBasket 2022?', o: ['Micić', 'Jokić', 'Bogdanović', 'Lučić'] },
  k5: { q: 'When did ŽKK Partizan win the EuroLeague?', o: ['Never', '1989', '1992', '2024'] },
  v1: { q: 'How many Olympic gold medals has Serbia won in water polo?', o: ['2', '3', '4', '5'] },
  v2: { q: 'Which Serbian water polo club has the most national titles?', o: ['Partizan', 'Crvena zvezda', 'Jug', 'Vojvodina'] },
  v3: { q: 'In which city is the "Trofej Triglav osiguranja" traditionally held?', o: ['Belgrade', 'Novi Sad', 'Niš', 'Kragujevac'] },
  v4: { q: 'How many players from one team are in the water in water polo?', o: ['6', '7', '8', '9'] },
  v5: { q: 'Who is the captain of Serbia at the 2024 Paris Olympics?', o: ['Filip Filipović', 'Dušan Mandić', 'Nikola Jakšić', 'TBD'] },
  o1: { q: 'When did Serbia win Olympic gold in volleyball (men)?', o: ['2000', '2008', '2016', '2020'] },
  o2: { q: 'Which is the most successful Serbian volleyball club in Europe?', o: ['Vojvodina', 'Partizan', 'Crvena zvezda', 'Radnički Kragujevac'] },
  o3: { q: 'How many players from one team are on court in volleyball?', o: ['5', '6', '7', '8'] },
  o4: { q: 'How many points to win a set in volleyball (standard)?', o: ['21', '25', '30', '15'] },
  o5: { q: 'Who is the head coach of the Serbian men\'s volleyball team?', o: ['Nikola Grbić', 'Slobodan Kovač', 'Igor Kolaković', 'Zoran Terzić'] },
  t1: { q: 'How many Grand Slam singles titles does Novak Djokovic have?', o: ['22', '23', '24', '25'] },
  t2: { q: 'What is Djokovic\'s record for weeks at ATP No. 1?', o: ['400+', '420+', '430+', '440+'] },
  t3: { q: 'In which city in Serbia is the ATP tournament held?', o: ['Novi Sad', 'Niš', 'Belgrade', 'Subotica'] },
  t4: { q: 'Which Serbian woman won Roland Garros?', o: ['Jelena Janković', 'Ana Ivanović', 'Both', 'Neither'] },
  t5: { q: 'In which year did Djokovic first become world No. 1?', o: ['2009', '2010', '2011', '2012'] },
  r1: { q: 'When did Serbia (SCG) win the men\'s handball World Championship?', o: ['1986', '1996', '2002', '2009'] },
  r2: { q: 'In which country did Yugoslavia win the 1986 handball World Championship?', o: ['Switzerland', 'Sweden', 'Germany', 'France'] },
  r3: { q: 'How many players from one team are on court in handball?', o: ['5', '6', '7', '8'] },
  r4: { q: 'How long is one half in handball?', o: ['25 min', '30 min', '35 min', '40 min'] },
  r5: { q: 'Which Serbian handball player played for Barcelona?', o: ['Momir Ilić', 'Ivan Nikčević', 'Žarko Šešum', 'All of the above'] },
  s1: { q: 'Which Serbian shooter won Olympic gold in Rio 2016?', o: ['Andrea Arsović', 'Ivana Maksimović', 'Zorana Arunović', 'Nikola Šaranović'] },
  s2: { q: 'In which discipline did Ivana Maksimović win silver in London 2012?', o: ['Air rifle', 'Small bore three position', 'Pistol', 'Trap'] },
  s3: { q: 'How many Olympic medals has Serbia won in shooting (total)?', o: ['3', '5', '7', '9'] },
  s4: { q: 'Where is the "Kovilovo" shooting range?', o: ['Belgrade', 'Novi Sad', 'Niš', 'Subotica'] },
  s5: { q: 'Which shooting club has the most titles in Serbia?', o: ['Partizan', 'Crvena zvezda', 'Dinamo', 'Strelac'] },
};

export const Q_IT: Record<string, Q> = {
  k1: { q: 'Quante volte la Serbia (Jugoslavia) ha vinto il Mondiale di basket?', o: ['3 volte', '4 volte', '5 volte', '6 volte'] },
  k2: { q: 'Quale serbo ha vinto l\'NBA con i Denver Nuggets nel 2023?', o: ['Bogdan Bogdanović', 'Nikola Jokić', 'Vasilije Micić', 'Boban Marjanović'] },
  k3: { q: 'In quale città si trova la hall "Aleksandar Nikolić"?', o: ['Novi Sad', 'Niš', 'Belgrado', 'Subotica'] },
  k4: { q: 'Chi portava la maglia 15 della Serbia all\'EuroBasket 2022?', o: ['Micić', 'Jokić', 'Bogdanović', 'Lučić'] },
  k5: { q: 'Quando lo ŽKK Partizan ha vinto l\'EuroLeague?', o: ['Mai', '1989', '1992', '2024'] },
  v1: { q: 'Quante medaglie d\'oro olimpiche ha vinto la Serbia nel water polo?', o: ['2', '3', '4', '5'] },
  v2: { q: 'Quale club serbo di pallanuoto ha più titoli nazionali?', o: ['Partizan', 'Crvena zvezda', 'Jug', 'Vojvodina'] },
  v3: { q: 'In quale città si tiene il "Trofej Triglav osiguranja"?', o: ['Belgrado', 'Novi Sad', 'Niš', 'Kragujevac'] },
  v4: { q: 'Quanti giocatori per squadra sono in acqua nel water polo?', o: ['6', '7', '8', '9'] },
  v5: { q: 'Chi è il capitano della Serbia alle Olimpiadi di Parigi 2024?', o: ['Filip Filipović', 'Dušan Mandić', 'Nikola Jakšić', 'TBD'] },
  o1: { q: 'Quando la Serbia ha vinto l\'oro olimpico nella pallavolo (uomini)?', o: ['2000', '2008', '2016', '2020'] },
  o2: { q: 'Qual è il club di pallavolo serbo di maggior successo in Europa?', o: ['Vojvodina', 'Partizan', 'Crvena zvezda', 'Radnički Kragujevac'] },
  o3: { q: 'Quanti giocatori per squadra sono in campo nella pallavolo?', o: ['5', '6', '7', '8'] },
  o4: { q: 'Fino a quanti punti si gioca un set nella pallavolo?', o: ['21', '25', '30', '15'] },
  o5: { q: 'Chi è il CT della nazionale serba di pallavolo maschile?', o: ['Nikola Grbić', 'Slobodan Kovač', 'Igor Kolaković', 'Zoran Terzić'] },
  t1: { q: 'Quanti titoli del Grande Slam in singolare ha Novak Đoković?', o: ['22', '23', '24', '25'] },
  t2: { q: 'Qual è il record di Đoković di settimane al n.1 ATP?', o: ['400+', '420+', '430+', '440+'] },
  t3: { q: 'In quale città in Serbia si tiene il torneo ATP?', o: ['Novi Sad', 'Niš', 'Belgrado', 'Subotica'] },
  t4: { q: 'Quale tennista serba ha vinto il Roland Garros?', o: ['Jelena Janković', 'Ana Ivanović', 'Entrambe', 'Nessuna'] },
  t5: { q: 'In quale anno Đoković è diventato per la prima volta n.1 al mondo?', o: ['2009', '2010', '2011', '2012'] },
  r1: { q: 'Quando la Serbia (SCG) ha vinto il Mondiale di pallamano (uomini)?', o: ['1986', '1996', '2002', '2009'] },
  r2: { q: 'In quale paese la Jugoslavia ha vinto il Mondiale di pallamano 1986?', o: ['Svizzera', 'Svezia', 'Germania', 'Francia'] },
  r3: { q: 'Quanti giocatori per squadra sono in campo nella pallamano?', o: ['5', '6', '7', '8'] },
  r4: { q: 'Quanto dura un tempo nella pallamano?', o: ['25 min', '30 min', '35 min', '40 min'] },
  r5: { q: 'Quale pallamanista serbo ha giocato nel Barcellona?', o: ['Momir Ilić', 'Ivan Nikčević', 'Žarko Šešum', 'Tutti'] },
  s1: { q: 'Quale tiratrice serba ha vinto l\'oro a Rio 2016?', o: ['Andrea Arsović', 'Ivana Maksimović', 'Zorana Arunović', 'Nikola Šaranović'] },
  s2: { q: 'In quale disciplina Ivana Maksimović ha vinto l\'argento a Londra 2012?', o: ['Carabina ad aria', 'Carabina 3 posizioni', 'Pistola', 'Trap'] },
  s3: { q: 'Quante medaglie olimpiche ha vinto la Serbia nel tiro a segno?', o: ['3', '5', '7', '9'] },
  s4: { q: 'Dove si trova il poligono "Kovilovo"?', o: ['Belgrado', 'Novi Sad', 'Niš', 'Subotica'] },
  s5: { q: 'Quale club di tiro ha più titoli in Serbia?', o: ['Partizan', 'Crvena zvezda', 'Dinamo', 'Strelac'] },
};

export function getQuestionText(questionId: string, lang: Lang, fallbackQ: string): string {
  if (lang === 'sr') return fallbackQ;
  const tr = lang === 'en' ? Q_EN[questionId] : Q_IT[questionId];
  return tr?.q ?? fallbackQ;
}

export function getQuestionOptions(questionId: string, lang: Lang, fallbackO: [string, string, string, string]): [string, string, string, string] {
  if (lang === 'sr') return fallbackO;
  const tr = lang === 'en' ? Q_EN[questionId] : Q_IT[questionId];
  return tr?.o ?? fallbackO;
}
