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
// and the menu follows 1.28 s later, as filmed on an RG SP.
const demo = document.querySelector('.demo');
if (demo) {
  const states = [[0, 'off'], [250, 'start'], [1280, 'logo'], [1530, 'menu']];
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
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => open(b));
    b.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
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
    const get = el('div', { className: 'get' });
    const { url, size, sha256 } = d.download;
    if (url) {
      get.append(el('a', { className: 'btn', href: url, ariaLabel: `Download for ${d.name}` }, 'Download'));
      if (size) get.append(size);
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
