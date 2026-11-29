# CreuDocs
The BETA version of Creu DESIGN.md System.

Uruchom stronę lokalnie:

```sh
npm install
npm run dev
```

Zbuduj wersję produkcyjną:

```sh
npm run build
```

`npm run build` = `vite build` + prerender: po zbudowaniu JS skrypt `scripts/prerender.mjs`
renderuje każdą trasę (landing, `/docs`, wszystkie `/components/<slug>`) w headless
Google Chrome for Testing i zapisuje gotowe HTML-e do `dist/` (plus `dist/404.html`).
Szybki build bez prerenderu: `npm run build:js`. Sam prerender istniejącej paczki:
`npm run prerender`. Podgląd gotowej paczki bez fallbacku SPA (prawdziwe 404):
`npm run serve:dist` → http://localhost:4173. Chrome można wskazać zmienną `CHROME_PATH`.
