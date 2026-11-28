# PokeCode

**Pokemon + Coding** — website preview kod dengan rupa dan rasa VS Code.

Live: **https://pokecodepreview.vercel.app**

![PokeCode](https://img.shields.io/badge/PokeCode-preview%20kod-e3350d)

## Ciri

- **Preview kod semua bahasa** — syntax highlight oleh [highlight.js](https://highlightjs.org) (190+ bahasa), auto-detect dari extension fail + pilihan manual dari status bar.
- **Logo rasmi setiap bahasa** — [Simple Icons](https://simpleicons.org), dipaparkan dalam explorer dan tabs seperti file icon theme VS Code.
- **Layout VS Code** — title bar, activity bar, file explorer, tabs, breadcrumbs, line numbers, active line, minimap (canvas), status bar.
- **Pokedex Bahasa** — setiap bahasa ada partner Pokemon, type, dan base stats (Popularity, Speed, Learning, Ecosystem).
- **Buka fail sendiri** — butang "Buka Fail" atau drag-drop ke editor (maks 2 MB). Tiada apa-apa dimuat naik; semuanya berlaku dalam browser.
- **Live Preview web (HTML/CSS/JS)** — render sebenar dalam iframe sandbox dengan console output (`console.log/warn/error` + ralat runtime). Fail CSS/JS yang dirujuk oleh HTML diselesaikan secara automatik dari tab atau contoh.
- **Animasi ReactBits** — Blur Text, Gradient Text, Count Up, Glare Hover dan Magnet diadaptasi daripada [reactbits.dev](https://reactbits.dev) untuk vanilla JS (hormat `prefers-reduced-motion`).
- **Responsive semua peranti** — drawer Explorer/Pokédex + backdrop di telefon, sentuhan besar, safe-area (notch), status bar ringkas.
- **Tema Dark+ dan Light+** — tersimpan dalam `localStorage`.

## Jalankan

Tiada build step. Buka terus:

```bash
# pilihan: serve statik
python3 -m http.server 8080
# kemudian buka http://localhost:8080
```

Atau buka `index.html` terus dalam browser (perlu sambungan internet untuk CDN
highlight.js, Simple Icons dan Google Fonts; tanpa internet, kod masih dipaparkan
tanpa warna dan dengan fallback badge extension).

## Struktur

```
index.html     — shell aplikasi (workbench VS Code)
styles.css     — tema Dark+/Light+ + token warna syntax Dark+
languages.js   — registry bahasa (logo, partner Pokemon, stats) + fail contoh
app.js         — tabs, explorer, highlight on-demand, minimap, Pokedex, drag-drop, live preview
reactbits.js   — animasi diadaptasi daripada ReactBits (BlurText, CountUp, GlareHover, Magnet)
docs/URD.md    — keperluan
docs/ADD.md    — keputusan reka bentuk
```

## Kredit

- **Developer:** Mistral AI × AdaMDesigner
- **Pembangun:** Mistral
- Syntax highlight: highlight.js · Logo: Simple Icons · Animasi: diadaptasi daripada ReactBits · Fon: Press Start 2P, JetBrains Mono
