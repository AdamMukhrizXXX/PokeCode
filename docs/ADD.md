# ADD — Keputusan Reka Bentuk (PokeCode)

## Seni bina
- Static site, tiada build: `index.html` + `styles.css` + `languages.js` + `app.js`.
- Syntax highlight: highlight.js 11 (CDN cdnjs). Bundle "common" dimuat dahulu; bahasa tambah
  dimuat on-demand dari `languages/{id}.min.js` bila fail dibuka.
- Logo bahasa: Simple Icons CDN (`cdn.simpleicons.org/<slug>/<hex>`), fallback badge extension.
- Minimap: canvas 2D, bar setiap baris (panjang ∝ panjang baris, warna dari indent).
- Ln/Col: `caretRangeFromPoint` / `caretPositionFromPoint` pada klik dalam kod.

## Reka bentuk visual (Unslop)
- Produk sebenar (editor) adalah skrin pertama; tiada hero palsu.
- Palet: VS Code Dark+ (#1e1e1e/#252526) + warna jenama Pokémon (merah #E3350D, kuning #FFCB05)
  pada satu tempat bermakna sahaja (status bar + wordmark).
- Fon: Press Start 2P (wordmark sahaja), JetBrains Mono (UI + kod). Tiada Inter.
- Teks copy spesifik, bahasa Melayu, tiada buzzword.

## Checkpoint Git
1. Skeleton + registry bahasa + samples.
2. Editor: tabs, highlight, minimap, status bar.
3. Explorer + logo + drag-drop + Pokédex + tema.
