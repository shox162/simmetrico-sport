# Sport's Evolution Atlas – Kviz (okrugli touch ekran 960×960)

Kviz **„Koliko poznaješ sport?”** za okrugli touch ekran **960×960 px**, fullscreen, sa animacijama i tematskim pozadinama.

## Alat

- **Next.js 14** (React) – SPA, fullscreen API, Framer Motion za animacije
- **Python** nije potreban za demo; sve radi u browseru. Za kasnije (npr. čuvanje rezultata) može se dodati mali Python API.

## Pokretanje

```bash
npm install
npm run dev
```

Otvori [http://localhost:3000](http://localhost:3000). Za fullscreen pritisni **START** (nakon izbora sporta) ili koristi F11.

## Gašenje / izlaz

- **Esc** – izlaz iz fullscreen moda (zatvara fullscreen, aplikacija ostaje u browseru).

## Šta je uključeno

1. **Početni ekran** – naslov „AREA 7 | SPORT'S EVOLUTION ATLAS”, točkić sa **6 sportova** (Košarka, Vaterpolo, Odbojka, Tenis, Rukomet, Streljaštvo), u centru dugme **START**. Izaberi sport pa START.
2. **Kviz** – 3 pitanja po sportu, tematska pozadina po izabranom sportu, animirani prelazi, prikaz tačnog/netačnog i dugme „Dalje”.
3. **Rezultati** – gauge („speedometer”) sa animiranom iglom, procenat i „Igraj ponovo”.

## Struktura

- `app/page.tsx` – glavna logika (faze, fullscreen, Esc)
- `app/globals.css` – stilovi za okrugli ekran i dugmad
- `components/HomeScreen.tsx` – početni ekran sa točkićem i START
- `components/QuizScreen.tsx` – pitanja i odgovori
- `components/ResultsScreen.tsx` – gauge i rezultat
- `data/sports.ts` – 6 sportova i pitanja (Srbija bolja od Italije)

Rezolucija je fiksirana na **960×960** unutar okruglog viewporta; na manjim ekranima se skalira.
