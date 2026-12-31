// Dark and light: the page's head applies the saved choice before anything is drawn.
const root = document.documentElement;
const theme = document.querySelector('.theme');
const setTheme = (name) => {
  root.dataset.theme = name;
  theme.setAttribute('aria-label', name === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue('--page');
};
setTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
theme.addEventListener('click', () => {
  const name = root.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(name);
  try { localStorage.setItem('theme', name); } catch { /* private mode: lasts until the page closes */ }
});

// Docs: on a phone, the page list opens from a button.
const pages = document.querySelector('.side button');
if (pages) pages.addEventListener('click', () => pages.setAttribute('aria-expanded', pages.getAttribute('aria-expanded') !== 'true'));

// The home page's demo, at real speed. Times are in ms from the press; the power LED lights at 250,
// and the menu follows 0.9 s later, as on an RG SP.
const demo = document.querySelector('.demo');
if (demo) {
  const states = [[0, 'off'], [250, 'start'], [1150, 'menu']];
  let timers = [];
  const powerOn = () => {
    timers.forEach(clearTimeout);
    timers = states.map(([ms, state]) => setTimeout(() => { demo.dataset.state = state; }, ms));
  };
  demo.querySelector('.power').addEventListener('click', powerOn);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still) Promise.all([...demo.querySelectorAll('img')].map((i) => i.decode().catch(() => {}))).then(powerOn);
}

// Features: one open at a time; Up and Down move, as on the device.
const menu = document.querySelector('.menu');
if (menu) {
  const buttons = [...menu.querySelectorAll('button')];
  const open = (b) => buttons.forEach((o) => {
    o.parentElement.classList.toggle('on', o === b);
    o.setAttribute('aria-expanded', o === b);
  });
  // In the two-column layout the features step on by themselves every 4 s while the list is in view, as a demo.
  // The pointer over the list pauses it; a click or Up/Down stops it for good. Not with reduced motion.
  const wide = matchMedia('(min-width: 60rem)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let timer = 0, seen = false, over = false, stopped = false;
  const auto = () => {
    clearInterval(timer);
    menu.classList.remove('auto');
    if (stopped || !seen || over || !wide.matches || calm.matches) return;
    void menu.offsetWidth; // restarts the progress line
    menu.classList.add('auto');
    timer = setInterval(() => {
      const i = buttons.findIndex((o) => o.getAttribute('aria-expanded') === 'true');
      open(buttons[(i + 1) % buttons.length]);
    }, 4000);
  };
  const stop = () => { stopped = true; auto(); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; auto(); }, { threshold: 0.4 }).observe(menu);
  menu.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { over = true; auto(); } });
  menu.addEventListener('pointerleave', () => { over = false; auto(); });
  wide.addEventListener('change', auto);
  calm.addEventListener('change', auto);
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => { stop(); open(b); });
    b.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      stop();
      const next = buttons[(i + step + buttons.length) % buttons.length];
      next.focus({ preventScroll: innerWidth >= 960 });
      open(next);
    });
  });
  // The other screens load once the section is near, so a switch is instant.
  new IntersectionObserver((seen, o) => {
    if (!seen.some((s) => s.isIntersecting)) return;
    o.disconnect();
    menu.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; });
  }, { rootMargin: '400px' }).observe(menu);
}

// Themes: the strip drifts left; a trackpad, a swipe, a drag or the arrows move it by hand, and the drift
// waits 3 s after the last of these. It loops over three copies of the set, kept between half a set and 1.5 sets
// from the start, so there is always room to scroll both ways. With reduced motion it only moves by hand.
const reel = document.querySelector('.reel');
if (reel) {
  const strip = reel.parentElement;
  const set = reel.querySelector('.track');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const speed = 32; // px a second
  let x = 0, wait = 0, over = false, seen = false, running = false, then = 0, glide = null, drag = null;
  // Moves x by one set when it leaves the middle; the copies look the same. Returns the shift.
  const loop = () => {
    const w = set.offsetWidth;
    const d = x < w / 2 ? w : x > w * 1.5 ? -w : 0;
    x += d;
    return d;
  };
  const put = () => { reel.scrollLeft = x; };
  const hold = () => { wait = performance.now() + 3000; };
  const tick = (now) => {
    const dt = Math.min(now - (then || now), 100) / 1000;
    then = now;
    if (glide) {
      const k = Math.min((now - glide.t) / 450, 1);
      x = glide.from + (glide.to - glide.from) * (1 - (1 - k) ** 3);
      if (k === 1) { glide = null; loop(); hold(); }
      put();
    } else if (!drag && !over && !still && now > wait) {
      x += speed * dt;
      loop();
      put();
    }
    running = seen;
    if (running) requestAnimationFrame(tick);
  };
  const go = (dir) => {
    if (glide) x = glide.to;
    glide = null;
    loop();
    const to = x + dir * (set.firstElementChild.offsetWidth + parseFloat(getComputedStyle(set).columnGap));
    if (still) { x = to; loop(); put(); hold(); } else glide = { from: x, to, t: performance.now() };
  };
  // A scroll we did not make (trackpad, swipe, Shift and wheel) moves x and holds the drift.
  reel.addEventListener('scroll', () => {
    if (Math.abs(reel.scrollLeft - x) < 2) return;
    x = reel.scrollLeft;
    glide = null;
    hold();
    if (loop()) put();
  }, { passive: true });
  reel.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    glide = null;
    drag = { from: e.clientX, x };
    reel.setPointerCapture(e.pointerId);
    reel.classList.add('drag');
  });
  reel.addEventListener('pointermove', (e) => {
    if (!drag) return;
    x = drag.x - (e.clientX - drag.from);
    drag.x += loop();
    put();
  });
  const drop = () => {
    if (!drag) return;
    drag = null;
    reel.classList.remove('drag');
    hold();
  };
  reel.addEventListener('pointerup', drop);
  reel.addEventListener('pointercancel', drop);
  strip.addEventListener('pointerenter', (e) => { over = e.pointerType === 'mouse'; });
  strip.addEventListener('pointerleave', () => { over = false; });
  strip.querySelector('.prev').addEventListener('click', () => go(-1));
  strip.querySelector('.next').addEventListener('click', () => go(1));
  // Start at the second copy, and run only while the strip is on screen.
  x = set.offsetWidth;
  put();
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen && !running) { running = true; then = 0; requestAnimationFrame(tick); }
  }).observe(reel);
}

// Devices: drawn from data/devices.json.
const lists = document.querySelectorAll('[data-devices]');
if (lists.length) {
  const el = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  };
  const picture = (d, alt) => {
    const img = el('img', { src: `assets/devices/${d.id}.webp`, alt, width: d.width_mm * 4, height: d.height_mm * 4 });
    img.style.setProperty('--w', d.width_mm);
    return img;
  };
  const card = (d) => {
    const name = el('h3', {}, d.name);
    if (d.note) name.append(' ', el('small', {}, d.note));
    if (d.warning) {
      // Shown on hover or focus; a tap focuses the button on a phone.
      const tip = el('span', { className: 'tip', id: `${d.id}-tip`, role: 'tooltip' }, d.warning);
      const info = el('button', { className: 'info', type: 'button', ariaLabel: `About the ${d.name} image` }, 'i');
      info.setAttribute('aria-describedby', tip.id);
      name.append(' ', el('span', { className: 'infobox' }, info, tip));
    }
    const get = el('div', { className: 'get' });
    const { url, sha256 } = d.download;
    if (url) {
      const count = () => window.goatcounter?.count?.({ path: `download-${d.id}`, title: `Download: ${d.name}`, event: true });
      get.append(el('a', { className: 'btn', href: url, onclick: count, ariaLabel: `Download for ${d.name}` }, 'Download'));
      if (sha256) get.append(el('a', { href: sha256, ariaLabel: `Checksum for ${d.name}` }, 'Checksum'));
    } else if (d.status === 'supported') {
      get.append(el('span', { className: 'wait' }, 'Coming soon'));
    }
    const e = el('article', { className: 'dev', id: d.id },
      el('figure', {}, picture(d, `${d.name}, front view`)), name, el('p', {}, d.screen, el('br'), d.chip), get);
    return e;
  };
  const tile = (d) => el('a', { href: `download.html#${d.id}` }, picture(d, ''), el('span', {}, d.name.replace('Anbernic ', '')));
  fetch('data/devices.json').then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(({ release, devices }) => {
    lists.forEach((list) => {
      const make = 'simple' in list.dataset ? tile : card;
      list.replaceChildren(...devices.filter((d) => d.status === list.dataset.devices).map(make));
    });
    const line = document.querySelector('.release');
    if (line && release.version) {
      line.append(`Latest version: ${release.version}. `);
      if (release.notes) line.append(el('a', { href: release.notes }, 'What’s new'));
      line.hidden = false;
    }
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }).catch(() => {
    lists[0].replaceChildren(el('p', {}, 'The device list didn’t load. Reload the page to try again.'));
  });
}
