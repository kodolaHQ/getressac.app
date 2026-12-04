// Motion only answers a gesture: with reduced motion, the demo video waits for a click.
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (const v of document.querySelectorAll('video[autoplay]')) {
    v.removeAttribute('autoplay');
    v.pause();
    v.controls = true;
  }
}

// Theme toggle: flips the current look (system choice or saved one) and remembers it.
for (const button of document.querySelectorAll('.theme')) {
  button.addEventListener('click', () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  });
}

// Aura picker: the same five auras as the app; Aube is the default (no data-aura).
// Pictures shot in each aura: data-aura-src / data-aura-poster hold the path with {aura}; the HTML's own src is Aube (no JS).
const showAura = (id) => {
  for (const el of document.querySelectorAll('[data-aura-src]')) el.src = el.dataset.auraSrc.replace('{aura}', id);
  for (const el of document.querySelectorAll('[data-aura-poster]')) el.poster = el.dataset.auraPoster.replace('{aura}', id);
};
const auraButtons = document.querySelectorAll('.auras button');
const pressAura = (id) => auraButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.aura === id)));
const startAura = document.documentElement.dataset.aura || 'aube';
pressAura(startAura);
if (startAura !== 'aube') showAura(startAura);
for (const button of auraButtons) {
  button.addEventListener('click', () => {
    const id = button.dataset.aura;
    if (id === 'aube') delete document.documentElement.dataset.aura;
    else document.documentElement.dataset.aura = id;
    pressAura(id);
    showAura(id);
    try { localStorage.setItem('aura', id); } catch {}
  });
}

// Passport demo: each keystroke pings the agent's label, which never changes; an empty field dims it.
for (const input of document.querySelectorAll('.pp input')) {
  const tag = document.querySelector(`.pp-tag[data-for="${input.id}"]`);
  input.addEventListener('input', () => {
    tag.classList.toggle('empty', !input.value);
    tag.classList.add('ping');
    clearTimeout(tag.ping);
    tag.ping = setTimeout(() => tag.classList.remove('ping'), 160);
  });
}

// Shortcuts as the app shows them: ⌘ / ⌃ on a Mac, Ctrl on a PC (Linux, Windows).
if (!/mac|iphone|ipad/i.test(navigator.userAgentData?.platform || navigator.platform)) {
  for (const k of document.querySelectorAll('kbd[data-pc]')) k.textContent = k.dataset.pc;
}
