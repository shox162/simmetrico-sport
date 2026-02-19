// 6 sportova u kojima Srbija tradicionalno nadmašuje Italiju
export type SportId = 'kosarka' | 'vaterpolo' | 'odbojka' | 'tenis' | 'rukomet' | 'taekvondo';

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
}

export interface Sport {
  id: SportId;
  name: string;
  shortName: string;
  color: string;
  gradient: string;
  bgStyle: string; // CSS background za tematsku pozadinu
  icon: string; // emoji ili simbol
  questions: QuizQuestion[];
}

export const SPORTS: Sport[] = [
  {
    id: 'kosarka',
    name: 'Košarka',
    shortName: 'Košarka',
    color: '#e67e22',
    gradient: 'linear-gradient(135deg, #2c3e50 0%, #e67e22 50%, #c0392b 100%)',
    bgStyle: 'radial-gradient(ellipse at center, #1a472a 0%, #0d2818 50%, #062010 100%), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px)',
    icon: '🏀',
    questions: [
      { id: 'k1', question: 'Koliko puta je Srbija (Jugoslavija) osvojila Svetsko prvenstvo u košarci?', options: ['3 puta', '4 puta', '5 puta', '6 puta'], correctIndex: 2 },
      { id: 'k2', question: 'Koji srpski košarkaš je osvojio NBA titulu sa Denver Nuggetsima 2023?', options: ['Bogdan Bogdanović', 'Nikola Jokić', 'Vasilije Micić', 'Boban Marjanović'], correctIndex: 1 },
      { id: 'k3', question: 'U kom gradu se nalazi „Aleksandar Nikolić” hala?', options: ['Novi Sad', 'Niš', 'Beograd', 'Subotica'], correctIndex: 2 },
      { id: 'k4', question: 'Koji košarkaš je nosio dres broj 15 u Srbiji na EP 2022?', options: ['Micić', 'Jokić', 'Bogdanović', 'Lučić'], correctIndex: 1 },
      { id: 'k5', question: 'Kada je ŽKK Partizan osvojio Evroligu?', options: ['Nikad', '1989', '1992', '2024'], correctIndex: 0 },
    ],
  },
  {
    id: 'vaterpolo',
    name: 'Vaterpolo',
    shortName: 'Vaterpolo',
    color: '#3498db',
    gradient: 'linear-gradient(180deg, #5dade2 0%, #3498db 40%, #1a5276 100%)',
    bgStyle: 'linear-gradient(180deg, #87ceeb 0%, #4a90c4 30%, #1e5f8a 70%, #0d3d5c 100%), radial-gradient(circle at 50% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)',
    icon: '🤽',
    questions: [
      { id: 'v1', question: 'Koliko je Srbija osvojila zlatnih olimpijskih medalja u vaterpolu?', options: ['2', '3', '4', '5'], correctIndex: 2 },
      { id: 'v2', question: 'Koji srpski vaterpolski klub ima najviše titula prvaka države?', options: ['Partizan', 'Crvena zvezda', 'Jug', 'Vojvodina'], correctIndex: 0 },
      { id: 'v3', question: 'U kom gradu se tradicionalno održava „Trofej Triglav osiguranja”?', options: ['Beograd', 'Novi Sad', 'Niš', 'Kragujevac'], correctIndex: 1 },
      { id: 'v4', question: 'Koliko igrača jedne ekipe je u vodi u vaterpolu?', options: ['6', '7', '8', '9'], correctIndex: 1 },
      { id: 'v5', question: 'Koji reprezentativac je kapiten Srbije na OI u Parizu 2024?', options: ['Filip Filipović', 'Dušan Mandić', 'Nikola Jakšić', 'nije još određeno'], correctIndex: 0 },
    ],
  },
  {
    id: 'odbojka',
    name: 'Odbojka',
    shortName: 'Odbojka',
    color: '#27ae60',
    gradient: 'linear-gradient(135deg, #1e8449 0%, #27ae60 50%, #2ecc71 100%)',
    bgStyle: 'linear-gradient(180deg, #2d5a27 0%, #1e4620 40%, #0f2310 100%), repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(255,255,255,0.04) 60px, rgba(255,255,255,0.04) 61px)',
    icon: '🏐',
    questions: [
      { id: 'o1', question: 'Kada je Srbija osvojila zlato na Olimpijadi u odbojci (muškarci)?', options: ['2000', '2008', '2016', '2020'], correctIndex: 0 },
      { id: 'o2', question: 'Koji je najuspešniji srpski odbojkaški klub u Evropi?', options: ['Vojvodina', 'Partizan', 'Crvena zvezda', 'Radnički Kragujevac'], correctIndex: 0 },
      { id: 'o3', question: 'Koliko igrača jedne ekipe je u polju u odbojci?', options: ['5', '6', '7', '8'], correctIndex: 1 },
      { id: 'o4', question: 'Do koliko poena se igra set u odbojci (osnovno)?', options: ['21', '25', '30', '15'], correctIndex: 1 },
      { id: 'o5', question: 'Koji je glavni trener muške odbojkaške reprezentacije Srbije?', options: ['Nikola Grbić', 'Slobodan Kovač', 'Igor Kolaković', 'Zoran Terzić'], correctIndex: 0 },
    ],
  },
  {
    id: 'tenis',
    name: 'Tenis',
    shortName: 'Tenis',
    color: '#9b59b6',
    gradient: 'linear-gradient(135deg, #6c3483 0%, #9b59b6 50%, #bb8fce 100%)',
    bgStyle: 'linear-gradient(180deg, #1a3d1a 0%, #0d260d 50%, #061806 100%), radial-gradient(ellipse 80% 40% at 50% 30%, rgba(200,230,200,0.15) 0%, transparent 60%)',
    icon: '🎾',
    questions: [
      { id: 't1', question: 'Koliko Grand Slam titula u singlu ima Novak Đoković?', options: ['22', '23', '24', '25'], correctIndex: 2 },
      { id: 't2', question: 'Koji je Đokovićev rekord po broju nedelja na broju 1 ATP liste?', options: ['400+', '420+', '430+', '440+'], correctIndex: 0 },
      { id: 't3', question: 'U kom gradu u Srbiji se održava ATP turnir?', options: ['Novi Sad', 'Niš', 'Beograd', 'Subotica'], correctIndex: 2 },
      { id: 't4', question: 'Koja teniserka je osvojila Roland Garros za Srbiju?', options: ['Jelena Janković', 'Ana Ivanović', 'Obe', 'Nijedna'], correctIndex: 2 },
      { id: 't5', question: 'U kojoj godini je Đoković prvi put bio broj 1 na svetu?', options: ['2009', '2010', '2011', '2012'], correctIndex: 2 },
    ],
  },
  {
    id: 'rukomet',
    name: 'Rukomet',
    shortName: 'Rukomet',
    color: '#e74c3c',
    gradient: 'linear-gradient(135deg, #c0392b 0%, #e74c3c 50%, #ec7063 100%)',
    bgStyle: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%), radial-gradient(circle at 30% 70%, rgba(230,76,60,0.2) 0%, transparent 40%)',
    icon: '🤾',
    questions: [
      { id: 'r1', question: 'Kada je Srbija (SCG) osvojila svetsko zlato u rukometu (muškarci)?', options: ['1986', '1996', '2002', '2009'], correctIndex: 0 },
      { id: 'r2', question: 'U kojoj zemlji je Jugoslavija osvojila SP u rukometu 1986?', options: ['Švicarska', 'Švedska', 'Nemačka', 'Francuska'], correctIndex: 0 },
      { id: 'r3', question: 'Koliko igrača jedne ekipe je u polju u rukometu?', options: ['5', '6', '7', '8'], correctIndex: 2 },
      { id: 'r4', question: 'Koliko traje jedan poluvreme u rukometu?', options: ['25 min', '30 min', '35 min', '40 min'], correctIndex: 1 },
      { id: 'r5', question: 'Koji srpski rukometaš je igrao u Barceloni?', options: ['Momir Ilić', 'Ivan Nikčević', 'Žarko Šešum', 'svi navedeni'], correctIndex: 3 },
    ],
  },
  {
    id: 'taekvondo',
    name: 'Taekvondo',
    shortName: 'Taekvondo',
    color: '#1abc9c',
    gradient: 'linear-gradient(135deg, #16a085 0%, #1abc9c 50%, #48c9b0 100%)',
    bgStyle: 'linear-gradient(180deg, #0d2a26 0%, #0a1f1c 50%, #051512 100%), radial-gradient(ellipse 70% 50% at 50% 50%, rgba(26,188,156,0.12) 0%, transparent 70%)',
    icon: '🥋',
    questions: [
      { id: 'tk1', question: 'Koja srpska taekvondista je osvojila olimpijsko zlato u Londonu 2012?', options: ['Tijana Bogdanović', 'Milica Mandić', 'Vanja Stanković', 'Nikola Jovanović'], correctIndex: 1 },
      { id: 'tk2', question: 'U kojoj kategoriji je Milica Mandić osvojila zlato na OI 2012?', options: ['do 57 kg', 'do 67 kg', 'preko 67 kg', 'preko 73 kg'], correctIndex: 2 },
      { id: 'tk3', question: 'Iz koje zemlje potiče taekvondo?', options: ['Japan', 'Kina', 'Južna Koreja', 'Tajland'], correctIndex: 2 },
      { id: 'tk4', question: 'Koliko rundi ima olimpijska borba u taekvondonu?', options: ['2', '3', '4', '5'], correctIndex: 1 },
      { id: 'tk5', question: 'Koja srpska taekvondista je osvojila srebro na OI u Riu 2016?', options: ['Milica Mandić', 'Tijana Bogdanović', 'Dragana Gladović', 'Nikola Jovanović'], correctIndex: 1 },
    ],
  },
];
