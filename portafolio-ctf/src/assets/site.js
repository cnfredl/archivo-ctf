const normalize = (value) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

function mountCatalog(catalog) {
  const search = catalog.querySelector('[data-machine-search]');
  if (!search) return;

  const cards = Array.from(catalog.querySelectorAll('[data-machine-card]'), (card) => ({
    card,
    text: normalize([
      card.querySelector('h2, h3').textContent, card.querySelector('p').textContent,
      card.dataset.topics, card.dataset.difficulty
    ].join(' '))
  }));
  const results = catalog.querySelector('[data-machine-results]');
  const empty = catalog.querySelector('[data-no-machines]');

  function filter() {
    const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const { card, text } of cards) {
      const visible = words.every((word) => text.includes(word));
      card.hidden = !visible;
      if (visible) shown += 1;
    }
    results.textContent = shown + (shown === 1 ? ' máquina' : ' máquinas');
    empty.hidden = shown !== 0;
  }

  search.addEventListener('input', filter);
  filter();
}

function mountSite(root = document) {
  root.querySelectorAll('[data-catalog]').forEach(mountCatalog);
  const toggle = root.querySelector('[data-motion-toggle]');
  if (toggle) {
    const panel = toggle.closest('.platform-panel');
    panel.dataset.motion = 'playing';
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const paused = panel.dataset.motion !== 'paused';
      panel.dataset.motion = paused ? 'paused' : 'playing';
      toggle.setAttribute('aria-label', paused ? 'Reanudar animación del cubo' : 'Pausar animación del cubo');
    });
  }
  root.querySelectorAll('.avatar img').forEach((image) => {
    const hideBrokenImage = () => { image.hidden = true; };
    if (image.complete && image.naturalWidth === 0) hideBrokenImage();
    image.addEventListener('error', hideBrokenImage, { once: true });
  });
}

mountSite();
