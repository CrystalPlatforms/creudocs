# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Zasady pracy

- **Serwer deweloperski uruchamia zawsze sam użytkownik** (`npm run dev`). Nie startuj go, nie zostawiaj w tle — po zmianach po prostu napisz, co i gdzie sprawdzić.
- Commity, push i wszystko z GitHubem tylko na wyraźną zgodę użytkownika, jako MrCrystal2, bez botów i bez linii Co-Authored-By.
- W tym projekcie nie ma TDD (decyzja w PRD); akceptacja pracy to HITL — użytkownik sam sprawdza rezultat w przeglądarce i po poprawkach.
- Teksty w UI strony i komponentów pisz **po angielsku**; z użytkownikiem rozmawiaj po polsku.
- Strony komponentów w docs to sam tytuł + żywe dema — **bez opisowych leadów i akapitów wyjaśniających** pod tytułem (użytkownik zabronił takich tekstów).
- NIE edytuj plików `.env` i innych z danymi wrażliwymi / kluczami API.
- PRD projektu: `plans/creudocs-prd.md` — katalog komponentów Alpha i decyzje produktowe są tam.

## Komendy

- `npm run dev` — serwer Vite (uruchamia użytkownik)
- `npm run build` — build produkcyjny
- `npm run typecheck` — `tsc --noEmit`; sprawdza tylko `.ts`/`.tsx` (starsze `.jsx` strony nie są typowane)

Testów automatycznych nie ma — walidacja to build + typecheck + ręczny przegląd użytkownika.

## Architektura

Projekt = **CreuDocs**: strona dokumentacji + biblioteka komponentów systemu designu **Creu ("Creumorphism")**. React 19 + Vite. Docelowo biblioteka stanie się paczką do importu w innych aplikacjach użytkownika.

**Biblioteka — `src/creu/`** (przyszła paczka, bez zależności runtime):
- `tokens.css` — całość języka wizualnego jako zmienne `--creu-*`: powierzchnie, kolory, cienie neumorficzne (`--creu-inset*`), promienie, typografia (ABeeZee / IBM Plex Mono), ruch. Ciemny motyw domyślny; jasny aktywuje `<html data-theme="light">`.
- `components/*.tsx` + współlokowany CSS; klasy z prefiksem `creu-`. Komponenty przyjmują ikony jako `ReactNode` — biblioteka sama nie zależy od żadnego zestawu ikon.
- Publiczne API tylko przez `src/creu/index.ts` (`import { Button } from '../creu'`).

**Strona docs (JS/JSX, nowy kod w TS):**
- `src/data/catalog.js` — jedyne źródło katalogu komponentów: z niego powstają grupy i slugi w sidebarze oraz trasy `#/components/<slug>` obsługiwane w `src/App.jsx` (hash routing, bez react-router).
- `src/App.jsx` — stan motywu (`data-theme` na `<html>` + localStorage `creudocs-theme`), mapowanie trasy → strona demo / placeholder „Not built yet.".
- `src/demo-pages/*.tsx` — żywe dema komponentów podpięte w `App.jsx` (obecnie `button`).
- `src/components/BranchedMenu.jsx` + `.css` — sidebar; przyjmuje kolory propsami z `App.jsx`.

**Assety:**
- `public/` — logo Creu w wariantach przezroczystych per motyw: `logo-trans.png` (ciemny), `logo-light-trans.png` (jasny); favicon = `logo-trans.png`.
- `crs-assets/` — materiały referencyjne użytkownika do adaptacji (loader na kropkach, wifi-spinner, crack-button, `crs-theme.css` z paletą); NIE są częścią builda — nie importować bez potrzeby.

## Język wizualny (Creumorphism)

- Lekki neumorfizm na neutralnych powierzchniach + zielony akcent Creu (`#167c51` ciemny / `#2bc585` jasny z `crs-theme.css`).
- Wzorzec stanów przycisku (obowiązuje dla nowych komponentów): spoczynek bez cienia → hover pokazuje obramowanie → klik wciska element do środka (`--creu-inset`).
- Ikony w demach: Tabler Icons (`@tabler/icons-react`).
- Snippety kodu w stronach demo są celowo wyłączone — wrócą na końcu projektu (decyzja użytkownika).
