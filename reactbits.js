/* PokeCode — animasi vanilla yang diadaptasi daripada komponen ReactBits (reactbits.dev):
   BlurText, GradientText, CountUp, GlareHover, Magnet. Hormat prefers-reduced-motion. */

(function () {
  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ReactBits: BlurText — huruf muncul satu-satu dengan blur */
  function blurText(el, step = 45) {
    const text = el.textContent;
    el.textContent = '';
    [...text].forEach((ch, i) => {
      const s = document.createElement('span');
      s.textContent = ch === ' ' ? '\u00A0' : ch;
      s.className = 'rb-char';
      s.style.animationDelay = `${i * step}ms`;
      el.appendChild(s);
    });
  }

  /* ReactBits: CountUp — nombor menggelingsir dari 0 ke nilai sasaran */
  function countUp(el, dur = 900) {
    const target = parseInt(el.dataset.count || '0', 10);
    if (REDUCED || isNaN(target)) {
      el.textContent = String(isNaN(target) ? 0 : target);
      return;
    }
    const start = performance.now();
    function tick(t) {
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ReactBits: GlareHover — kilauan cahaya mengikut kursor */
  function glare(el) {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--gx', `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty('--gy', `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  }

  /* ReactBits: Magnet — butang tertarik sedikit ke arah kursor */
  function magnet(el, strength = 0.22) {
    if (REDUCED || window.matchMedia('(pointer: coarse)').matches) return;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * strength;
      const y = (e.clientY - r.top - r.height / 2) * strength;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  }

  window.ReactBits = { blurText, countUp, glare, magnet, reduced: REDUCED };
})();
