/* PokeCode — app logic */
/* eslint-disable */

const $ = (id) => document.getElementById(id);

const HL_BASE = window.HLJS_BASE || 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0';
const ICON_BASE = 'https://cdn.simpleicons.org';

const state = {
  files: [],
  active: null,
  theme: localStorage.getItem('pokecode-theme') || 'dark',
  langOverride: null
};

function isMobile() {
  return window.matchMedia('(max-width: 820px)').matches;
}

function openDrawer(el, btn) {
  el.classList.remove('hidden');
  if (isMobile()) {
    el.classList.add('mobile-open');
    $('backdrop').classList.add('show');
  }
  if (btn) btn.classList.add('on');
}

function closeDrawer(el, btn) {
  el.classList.remove('mobile-open');
  if (btn) btn.classList.remove('on');
  if (isMobile()) {
    $('backdrop').classList.remove('show');
  } else {
    el.classList.add('hidden');
  }
}

function closeAllDrawers() {
  closeDrawer($('sidebar'), $('act-explorer'));
  closeDrawer($('pokedex'), $('act-dex'));
}

function toggleDrawer(id, btnId) {
  const el = $(id);
  const btn = $(btnId);
  const isOpen = isMobile() ? el.classList.contains('mobile-open') : !el.classList.contains('hidden');
  if (isOpen) closeDrawer(el, btn);
  else openDrawer(el, btn);
}

/* ---------- icons ---------- */

function iconURL(lang) {
  if (!lang || !lang.slug) return null;
  return `${ICON_BASE}/${lang.slug}/${lang.color || '8b8b8b'}`;
}

function iconImg(name, lang) {
  const url = iconURL(lang);
  const ext = name.includes('.') ? name.split('.').pop() : name;
  if (!url) {
    return `<span class="fallback-icon" title="${ext}">${ext.slice(0, 3)}</span>`;
  }
  return `<img src="${url}" alt="" loading="lazy" onerror="this.outerHTML=PokeCode.fallback('${ext.replace(/'/g, '')}')">`;
}

function fallback(ext) {
  return `<span class="fallback-icon">${String(ext).slice(0, 3)}</span>`;
}

window.PokeCode = { fallback };

/* ---------- toast ---------- */

let toastTimer = null;
function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ---------- language loading ---------- */

const loadedLangs = new Set();

function loadExtraLanguage(hlId) {
  return new Promise((resolve) => {
    if (!window.hljs || hljs.getLanguage(hlId) || loadedLangs.has(hlId)) return resolve();
    loadedLangs.add(hlId);
    const s = document.createElement('script');
    s.src = `${HL_BASE}/languages/${hlId}.min.js`;
    s.onload = () => resolve();
    s.onerror = () => resolve();
    document.head.appendChild(s);
  });
}

/* ---------- language detection ---------- */

function langFromName(name) {
  const ext = name.toLowerCase().split('.').pop();
  const id = EXT_LANG[ext];
  return id ? LANGS.find((L) => L.id === id) : null;
}

function guessLang(file) {
  if (file.lang) return LANGS.find((L) => L.id === file.lang) || null;
  const byExt = langFromName(file.name);
  if (byExt) return byExt;
  if (window.hljs) {
    const res = hljs.highlightAuto(file.code);
    if (res.language) {
      return LANGS.find((L) => L.hl === res.language) || { name: res.language, hl: res.language, slug: null };
    }
  }
  return null;
}

/* ---------- files / tabs ---------- */

function openFile(file) {
  const existing = state.files.find((f) => f.name === file.name);
  if (existing) {
    state.active = existing;
  } else {
    state.files.push(file);
    state.active = file;
    if (file.lang === undefined) file.lang = null;
    renderTabs();
  }
  renderAll();
}

function closeFile(name) {
  const i = state.files.findIndex((f) => f.name === name);
  if (i === -1) return;
  state.files.splice(i, 1);
  if (state.active && state.active.name === name) {
    state.active = state.files[Math.min(i, state.files.length - 1)] || null;
  }
  renderAll();
}

function renderTabs() {
  const tabs = $('tabs');
  tabs.innerHTML = '';
  for (const f of state.files) {
    const lang = f.resolvedLang;
    const b = document.createElement('button');
    b.className = 'tab' + (state.active === f ? ' on' : '');
    b.setAttribute('role', 'tab');
    b.innerHTML = `${iconImg(f.name, lang)}<span>${f.name}</span><span class="close" title="Tutup">&times;</span>`;
    b.addEventListener('click', (e) => {
      if (e.target.classList.contains('close')) {
        closeFile(f.name);
      } else {
        state.active = f;
        renderAll();
      }
    });
    tabs.appendChild(b);
  }
}

/* ---------- editor render ---------- */

async function renderEditor() {
  const code = $('code');
  const gutter = $('gutter');
  const host = $('code-host');
  const file = state.active;

  if (!file) {
    code.innerHTML = '';
    gutter.innerHTML = '';
    $('breadcrumbs').textContent = '';
    $('win-title').textContent = 'PokeCode';
    $('sb-lang').textContent = 'Pilih Bahasa';
    $('active-line').style.display = 'none';
    renderDex(null);
    return;
  }

  if (!file.resolvedLang) {
    file.resolvedLang = guessLang(file);
    toast(`Bahasa dikesan: ${file.resolvedLang ? file.resolvedLang.name : 'tidak pasti'}`);
  }
  const lang = file.resolvedLang;
  const hlId = (state.langOverride && state.active === state.overrideTarget) ? state.langOverride : (lang ? lang.hl : 'plaintext');

  await loadExtraLanguage(hlId);

  let html;
  if (window.hljs && hljs.getLanguage(hlId)) {
    html = hljs.highlight(file.code, { language: hlId, ignoreIllegals: true }).value;
  } else if (window.hljs) {
    const res = hljs.highlightAuto(file.code);
    html = res.value;
  } else {
    html = file.code.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  }
  code.innerHTML = html;

  const lines = file.code.split('\n');
  gutter.innerHTML = lines.map((_, i) => `<div data-line="${i + 1}">${i + 1}</div>`).join('');

  $('bc-text').innerHTML = `<span>pokecode</span><span>&#8250;</span><span>samples</span><span>&#8250;</span><span style="color:var(--fg-strong)">${file.name}</span>`;
  $('win-title').textContent = `${file.name} — PokeCode`;
  $('sb-lang').textContent = lang ? lang.name : 'Plain Text';
  $('sb-pos').textContent = 'Ln 1, Col 1';
  void host;

  drawMinimap(lines);
  renderDex(lang);

  const previewable = lang && ['html', 'css', 'javascript'].includes(lang.id);
  $('pv-toggle').hidden = !previewable;
  if (!previewable) {
    setPreview(false);
  } else {
    if (state.previewOn) renderPreview();
    else if (isMobile()) toast('Preview web tersedia — ketik butang Preview di atas');
  }

  if (state.langOverride && state.active === state.overrideTarget) {
    $('sb-lang').textContent = (LANGS.find((L) => L.hl === state.langOverride) || { name: state.langOverride }).name + ' *';
  }
}

/* ---------- minimap ---------- */

function drawMinimap(lines) {
  const canvas = $('minimap-canvas');
  const scroll = $('code-scroll');
  const H = 2;
  const GAP = 1;
  const height = Math.max(lines.length, 1) * (H + GAP);
  canvas.style.height = `${height}px`;
  canvas.width = 61 * devicePixelRatio;
  canvas.height = height * devicePixelRatio;
  const ctx = canvas.getContext('2d');
  ctx.scale(devicePixelRatio, devicePixelRatio);
  ctx.clearRect(0, 0, 61, height);

  const cs = getComputedStyle(document.documentElement);
  const base = cs.getPropertyValue('--line-no').trim() || '#858585';

  lines.forEach((line, i) => {
    const indent = line.match(/^\s*/)[0].length;
    const len = Math.max(line.trim().length, 0);
    if (!len) return;
    const w = Math.min(len * 0.75, 56 - indent * 1.6);
    if (w <= 0) return;
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = base;
    ctx.fillRect(6 + indent * 1.6, i * (H + GAP), w, H);
  });
  ctx.globalAlpha = 1;
  syncMinimapSlider();
}

function syncMinimapSlider() {
  const scroll = $('code-scroll');
  const slider = $('minimap-slider');
  const total = scroll.scrollHeight;
  const view = scroll.clientHeight;
  if (total <= view) {
    slider.style.display = 'none';
    return;
  }
  slider.style.display = 'block';
  const scale = view / total;
  const mapH = $('minimap-canvas').clientHeight || 1;
  const ratio = mapH / total;
  slider.style.top = `${scroll.scrollTop * ratio}px`;
  slider.style.height = `${Math.max(view * ratio, 20)}px`;
}

$('minimap').addEventListener('click', (e) => {
  const rect = $('minimap-canvas').getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  const scroll = $('code-scroll');
  scroll.scrollTop = ratio * scroll.scrollHeight - scroll.clientHeight / 2;
});

$('code-scroll').addEventListener('scroll', syncMinimapSlider);
window.addEventListener('resize', syncMinimapSlider);

/* ---------- caret line/col ---------- */

$('code-host').addEventListener('click', (e) => {
  const range = document.caretRangeFromPoint
    ? document.caretRangeFromPoint(e.clientX, e.clientY)
    : document.caretPositionFromPoint
      ? (() => {
          const p = document.caretPositionFromPoint(e.clientX, e.clientY);
          const r = document.createRange();
          r.setStart(p.offsetNode, p.offset);
          return r;
        })()
      : null;
  if (!range || !$('code-host').contains(range.startContainer)) return;
  const codeEl = $('code');
  const r = document.createRange();
  r.selectNodeContents(codeEl);
  try {
    r.setEnd(range.startContainer, range.startOffset);
  } catch {
    return;
  }
  const text = r.toString();
  const line = text.split('\n').length;
  const col = text.length - text.lastIndexOf('\n');
  $('sb-pos').textContent = `Ln ${line}, Col ${col}`;

  const idx = line - 1;
  document.querySelectorAll('#gutter div').forEach((d, i) => d.classList.toggle('on', i === idx));
  const al = $('active-line');
  al.style.display = 'block';
  al.style.top = `${8 + idx * 20}px`;
});

/* ---------- explorer ---------- */

function renderTree() {
  const tree = $('tree');
  tree.innerHTML = '';

  const group = document.createElement('div');
  group.className = 'group';
  group.textContent = 'CONTOH';
  tree.appendChild(group);

  for (const s of SAMPLES) {
    const lang = langFromName(s.name) || LANGS.find((L) => L.id === s.lang);
    const b = document.createElement('button');
    b.className = 'file' + (state.active && state.active.name === s.name ? ' on' : '');
    b.innerHTML = `${iconImg(s.name, lang)}<span>${s.name}</span>`;
    b.addEventListener('click', () => {
      openFile({ name: s.name, code: s.code, lang: s.lang });
      if (isMobile()) closeDrawer($('sidebar'), $('act-explorer'));
    });
    tree.appendChild(b);
  }

  const userFiles = state.files.filter((f) => f.user);
  if (userFiles.length) {
    const g2 = document.createElement('div');
    g2.className = 'group';
    g2.textContent = 'FAIL ANDA';
    tree.appendChild(g2);
    for (const f of userFiles) {
      const b = document.createElement('button');
      b.className = 'file' + (state.active === f ? ' on' : '');
      b.innerHTML = `${iconImg(f.name, f.resolvedLang)}<span>${f.name}</span>`;
      b.addEventListener('click', () => {
        openFile(f);
        if (isMobile()) closeDrawer($('sidebar'), $('act-explorer'));
      });
      tree.appendChild(b);
    }
  }
}

/* ---------- pokedex ---------- */

const TYPE_COLORS = {
  Electric: '#f7d02c', Poison: '#a33ea1', Normal: '#a8a77a', Fighting: '#c22e28',
  Rock: '#b6a136', Ground: '#e2bf65', Steel: '#b7b7ce', Dark: '#705746',
  Psychic: '#f95587', Water: '#6390f0', Flying: '#a98ff3', Bug: '#a6b91a',
  Fairy: '#d685ad', Dragon: '#6f35fc', Fire: '#ee8130'
};

function statBar(label, val) {
  const color = val >= 80 ? '#3fb950' : val >= 55 ? '#ffcb05' : '#e3350d';
  return `<div class="stat-row"><span class="label">${label}</span><span class="stat-bar"><i style="width:${val}%;background:${color}"></i></span><span class="val" data-count="${val}">0</span></div>`;
}

function renderDex(lang) {
  const card = $('dex-card');
  if (!lang) {
    card.innerHTML = `
      <div class="dex-head">
        <div class="dex-sprite"><span style="font-size:20px;color:var(--fg-strong)">&#63;</span></div>
        <div><div class="dex-name">Pokedex Bahasa</div><div class="dex-no">Buka fail untuk mengesan bahasa</div></div>
      </div>
      <p class="dex-dexline">Setiap bahasa pengaturcaraan direkod di sini: type, stats dan partner Pok&eacute;mon. Buka fail contoh di explorer untuk melihat rekod bahasa.</p>`;
    return;
  }

  const dex = lang.dex;
  const types = dex ? dex.types : ['???'];
  const sprite = iconURL(lang)
    ? `<img src="${iconURL(lang)}" alt="">`
    : `<span style="font-size:18px;font-weight:700;color:#fff">${lang.name.slice(0, 2)}</span>`;

  card.innerHTML = `
    <div class="dex-head">
      <div class="dex-sprite">${sprite}</div>
      <div>
        <div class="dex-name">${lang.name}</div>
        <div class="dex-no">${dex ? 'No.' + String(dex.no).padStart(3, '0') + ' — ' + dex.name : 'Entri tidak direkodkan'}</div>
        <div class="dex-types">${types.map((t) => `<span class="dex-type type-${t.toLowerCase()}">${t}</span>`).join('')}</div>
      </div>
    </div>
    ${dex ? `<p class="dex-dexline">${lang.name} berpasangan dengan <b style="color:var(--fg-strong)">${dex.name}</b>. Rekod Pokedex meraikan bahasa ini dalam PokeCode.</p>` : '<p class="dex-dexline">Bahasa ini masih belum ada partner Pokemon dalam Pokedex.</p>'}
    <div class="stat-head">Base Stats</div>
    ${statBar('Popularity', lang.stats.popularity)}
    ${statBar('Speed', lang.stats.speed)}
    ${statBar('Learning', lang.stats.learning)}
    ${statBar('Ecosystem', lang.stats.ecosystem)}
    <div class="dex-catch"><b>Gotta catch 'em all.</b> PokeCode mengesan bahasa dari extension fail; ${LANGS.length} bahasa direkod di sini, dan highlight.js menyokong 190+ bahasa.</div>`;

  card.classList.remove('rb-in');
  void card.offsetWidth;
  card.classList.add('rb-in');
  ReactBits.glare(card);
  card.querySelectorAll('[data-count]').forEach((el) => ReactBits.countUp(el));
}

/* ---------- language dropdown ---------- */

function showLangDropdown(anchor) {
  closeDropdown();
  const dd = document.createElement('div');
  dd.className = 'dropdown';
  dd.id = 'lang-dd';
  const current = state.active && state.active.resolvedLang ? state.active.resolvedLang.hl : null;
  for (const L of LANGS) {
    const b = document.createElement('button');
    b.className = 'item';
    b.innerHTML = `${iconImg(L.name + '.' + (L.exts[0] || 'x'), L)}<span>${L.name}</span><span class="count">${L.hl}</span>`;
    if (current === L.hl) b.style.background = 'var(--hover)';
    b.addEventListener('click', () => {
      state.langOverride = L.hl;
      state.overrideTarget = state.active;
      closeDropdown();
      renderEditor();
      toast(`Mod bahasa: ${L.name}`);
    });
    dd.appendChild(b);
  }
  document.body.appendChild(dd);
  const r = anchor.getBoundingClientRect();
  dd.style.left = `${Math.min(r.left, window.innerWidth - 250)}px`;
  dd.style.bottom = `${window.innerHeight - r.top + 4}px`;
  dd.style.top = 'auto';
  setTimeout(() => document.addEventListener('click', closeDropdownOnce), 0);
}

function closeDropdownOnce(e) {
  if (e.target.closest && e.target.closest('#lang-dd')) return;
  closeDropdown();
}

function closeDropdown() {
  const dd = $('lang-dd');
  if (dd) dd.remove();
  document.removeEventListener('click', closeDropdownOnce);
}

/* ---------- file opening ---------- */

function readFile(file) {
  if (file.size > 2 * 1024 * 1024) {
    toast('Fail terlalu besar (maks 2 MB).');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    openFile({ name: file.name, code: String(reader.result).replace(/\r\n/g, '\n'), user: true });
  };
  reader.readAsText(file);
}

$('file-input').addEventListener('change', (e) => {
  if (e.target.files[0]) readFile(e.target.files[0]);
  e.target.value = '';
});

$('btn-open').addEventListener('click', () => $('file-input').click());
$('menu-file').addEventListener('click', () => $('file-input').click());

const wrap = $('code-wrap');
let dragDepth = 0;
wrap.addEventListener('dragover', (e) => {
  e.preventDefault();
});
wrap.addEventListener('dragenter', (e) => {
  e.preventDefault();
  dragDepth++;
  $('drop-overlay').hidden = false;
});
wrap.addEventListener('dragleave', () => {
  if (--dragDepth <= 0) {
    dragDepth = 0;
    $('drop-overlay').hidden = true;
  }
});
wrap.addEventListener('drop', (e) => {
  e.preventDefault();
  dragDepth = 0;
  $('drop-overlay').hidden = true;
  if (e.dataTransfer.files[0]) readFile(e.dataTransfer.files[0]);
});

/* ---------- menus ---------- */

$('menu-view').addEventListener('click', () => {
  toggleDrawer('pokedex', 'act-dex');
});

$('menu-help').addEventListener('click', showAbout);

$('btn-theme').addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

$('act-settings').addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

function setTheme(t) {
  document.documentElement.dataset.theme = t;
  localStorage.setItem('pokecode-theme', t);
  if (state.active) drawMinimap(state.active.code.split('\n'));
}

function togglePanel(id) {
  const el = $(id);
  const btn = $('act-dex');
  el.classList.toggle('hidden');
  btn.classList.toggle('on', !el.classList.contains('hidden'));
}

$('backdrop').addEventListener('click', closeAllDrawers);

document.addEventListener('click', (e) => {
  const btn = e.target.closest && e.target.closest('.close-panel');
  if (!btn) return;
  closeDrawer($(btn.dataset.close), btn.dataset.close === 'sidebar' ? $('act-explorer') : $('act-dex'));
});

$('act-dex').addEventListener('click', () => toggleDrawer('pokedex', 'act-dex'));
$('act-explorer').addEventListener('click', () => toggleDrawer('sidebar', 'act-explorer'));

window.addEventListener('resize', () => {
  if (!isMobile()) {
    ['sidebar', 'pokedex'].forEach((id) => $(id).classList.remove('mobile-open'));
    $('backdrop').classList.remove('show');
  }
  syncMinimapSlider();
});
$('act-search').addEventListener('click', (e) => showLangDropdown(e.currentTarget));
$('sb-lang').addEventListener('click', (e) => showLangDropdown(e.currentTarget));
$('sb-branch').parentElement.addEventListener('click', () => toast('Repo: pokecode — branch main (demo)'));
$('sb-problems').addEventListener('click', () => toast('Tiada masalah dikesan dalam fail ini.'));

function showAbout() {
  closeDropdown();
  const back = document.createElement('div');
  back.className = 'modal-back';
  back.id = 'about';
  back.innerHTML = `
    <div class="modal">
      <h3><span class="p">POKE</span><span class="c">CODE</span></h3>
      <p>Preview kod gaya VS Code untuk semua bahasa pengaturcaraan — dengan logo rasmi setiap bahasa dan Pokedex bahasa.</p>
      <p>Syntax highlight oleh highlight.js (190+ bahasa). Logo oleh Simple Icons. Semuanya berjalan dalam browser anda; tiada fail dimuat naik.</p>
      <div class="who">
        <b>Developer:</b> Mistral AI &times; AdaMDesigner<br />
        <b>Pembangun:</b> Mistral
      </div>
      <div class="row-end"><button class="btn primary" id="about-close">Menang!</button></div>
    </div>`;
  document.body.appendChild(back);
  back.addEventListener('click', (e) => {
    if (e.target === back || e.target.id === 'about-close') back.remove();
  });
}

/* ---------- Live Preview (HTML/CSS/JS) ---------- */

function findSource(name) {
  const open = state.files.find((x) => x.name === name);
  if (open) return open.code;
  const sample = SAMPLES.find((x) => x.name === name);
  return sample ? sample.code : null;
}

const CONSOLE_SHIM = '<scr' + 'ipt>(function(){' +
  'function send(level,args){try{parent.postMessage({pokecodeConsole:true,level:level,text:args.map(function(a){try{return typeof a==="object"&&a!==null?JSON.stringify(a):String(a)}catch(e){return String(a)}}).join(" ")},"*")}catch(e){}}' +
  '["log","warn","error","info"].forEach(function(k){var o=console[k].bind(console);console[k]=function(){send(k,[].slice.call(arguments));o.apply(console,arguments)}});' +
  'window.addEventListener("error",function(e){send("error",[e.message+" ("+e.lineno+":"+e.colno+")"])});' +
  '})();<\/scr' + 'ipt>';

function inlineAssets(doc) {
  doc = doc.replace(/<link[^>]*href=["']([^"']+\.css)["'][^>]*>/gi, (m, href) => {
    const css = findSource(href.split('/').pop());
    return css ? '<style>\n' + css + '\n</style>' : m;
  });
  doc = doc.replace(/<script[^>]*src=["']([^"']+)['"][^>]*>\s*<\/script>/gi, (m, src) => {
    const js = findSource(src.split('/').pop());
    return js ? '<scr' + 'ipt>\n' + js + '\n<\/scr' + 'ipt>' : m;
  });
  return doc;
}

function composePreview() {
  const f = state.active;
  if (!f) return '';
  const lang = f.resolvedLang;

  if (lang.id === 'html') {
    let doc = inlineAssets(f.code);
    doc = doc.includes('<head')
      ? doc.replace(/<head([^>]*)>/i, (m) => m + CONSOLE_SHIM)
      : CONSOLE_SHIM + doc;
    return doc;
  }

  if (lang.id === 'css') {
    const hosts = [...state.files, ...SAMPLES].filter(
      (x) => x.name.toLowerCase().endsWith('.html') && x.code.includes(f.name)
    );
    if (hosts.length) {
      let doc = inlineAssets(hosts[0].code);
      doc = doc.replace(new RegExp('<link[^>]*href=["\']' + f.name + '["\'][^>]*>', 'gi'),
        '<style>\n' + f.code + '\n</style>');
      return doc.includes('<head')
        ? doc.replace(/<head([^>]*)>/i, (m) => m + CONSOLE_SHIM)
        : CONSOLE_SHIM + doc;
    }
    return '<!DOCTYPE html><html lang="ms"><head><meta charset="UTF-8">' + CONSOLE_SHIM +
      '<style>body{font-family:monospace;margin:0;background:#f6f6f6;color:#222}' +
      '.pv-demo{max-width:640px;margin:24px auto;padding:0 16px}' +
      '</style><style>\n' + f.code + '\n</style></head><body>' +
      '<div class="pv-demo"><h1>CSS Preview: ' + f.name + '</h1>' +
      '<p>Gaya dari fail ini dipakai pada elemen di bawah.</p>' +
      '<div class="pv-demo-card"><h2>Kad contoh</h2><p>Teks penerangan ringkas.</p><button>Butang</button></div>' +
      '<ul><li>Senarai satu</li><li>Senarai dua</li><li>Senarai tiga</li></ul>' +
      '</div></body></html>';
  }

  return '<!DOCTYPE html><html lang="ms"><head><meta charset="UTF-8">' + CONSOLE_SHIM +
    '<style>body{font-family:monospace;background:#1e1e1e;color:#9cdcfe;display:grid;' +
    'place-items:center;height:100vh;margin:0;text-align:center}small{color:#6a9955}</style></head><body>' +
    '<div><p>' + f.name + ' dilaksanakan.</p><small>Output console.log di bawah</small></div>' +
    '<scr' + 'ipt>\n' + f.code + '\n<\/scr' + 'ipt></body></html>';
}

function appendConsole(level, text) {
  const box = $('pv-console');
  if (!box) return;
  const line = document.createElement('span');
  line.className = 'line log-' + (level === 'warn' || level === 'error' || level === 'info' ? level : 'log');
  line.textContent = text;
  box.appendChild(line);
  while (box.children.length > 60) box.removeChild(box.firstChild);
  box.scrollTop = box.scrollHeight;
}

function renderPreview() {
  if (!state.active || !state.previewOn) return;
  $('pv-console').innerHTML = '';
  $('pv-url').textContent = 'pokecode://preview/' + state.active.name;
  $('pv-frame').srcdoc = composePreview();
}

function setPreview(on) {
  state.previewOn = on;
  $('preview').hidden = !on;
  $('pv-code').classList.toggle('on', !on);
  $('pv-preview').classList.toggle('on', on);
  if (on) renderPreview();
  else syncMinimapSlider();
}

$('pv-code').addEventListener('click', () => setPreview(false));
$('pv-preview').addEventListener('click', () => setPreview(true));
$('pv-reload').addEventListener('click', renderPreview);

window.addEventListener('message', (e) => {
  if (e.data && e.data.pokecodeConsole) appendConsole(e.data.level, e.data.text);
});

/* ---------- boot ---------- */

function renderAll() {
  renderTabs();
  renderTree();
  renderEditor();
}

(function boot() {
  setTheme(state.theme);
  document.querySelectorAll('.brand .wordmark span').forEach((el) => ReactBits.blurText(el));
  document.querySelectorAll('.btn').forEach((b) => ReactBits.magnet(b));
  $('lang-count').textContent = String(LANGS.length);
  $('lang-count').hidden = false;
  $('sb-hint').innerHTML = `Gotta catch 'em all &#8212; 190+ bahasa, ${LANGS.length} dalam Pokedex`;
  if (isMobile()) {
    $('sidebar').classList.add('hidden');
    $('pokedex').classList.add('hidden');
  }
  openFile({ name: SAMPLES[0].name, code: SAMPLES[0].code, lang: SAMPLES[0].lang });
})();
