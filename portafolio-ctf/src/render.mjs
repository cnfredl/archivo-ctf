const symbols = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  diagonal: '<path d="M7 17 17 7M7 7h10v10"/>',
  back: '<path d="M20 12H5m6 6-6-6 6-6"/>',
  up: '<path d="M12 19V5m-5 5 5-5 5 5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  pause: '<path d="M9 6v12M15 6v12"/>',
  play: '<path d="m9 6 10 6-10 6z"/>'
};

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
}

const icon = (name, size = 17) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name]}</svg>`;
const e = escapeHtml;

const platforms = { htb: 'Hack The Box', echoctf: 'echoCTF' };
const profileLinks = { linkedin: 'LinkedIn', github: 'GitHub', ...platforms };
export const projectGroups = { proyecto: 'Proyectos', laboratorio: 'Laboratorios', certificacion: 'Certificaciones' };
function difficulty(machine) {
  if (!machine.level) return '';
  const level = e(machine.level);
  const label = level.charAt(0).toUpperCase() + level.slice(1);
  return `<span class="difficulty" data-level="${level}" lang="en"><span class="sr-only" lang="es">Dificultad </span><span>${label}</span></span>`;
}

function machineCount(count) {
  return `${count} ${count === 1 ? 'máquina' : 'máquinas'}`;
}

function navigation(base, current, detail) {
  const links = { ...platforms, proyectos: 'Proyectos' };
  return Object.entries(links).map(([key, label]) => {
    const active = current === key ? ` aria-current="${detail ? 'location' : 'page'}"` : '';
    const text = key === 'htb'
      ? '<span class="nav-full" aria-hidden="true">Hack The Box</span><span class="nav-short" aria-hidden="true">HTB</span>'
      : label;
    return `<a href="${base}${key}/index.html" data-platform="${key}" aria-label="${label}"${active}>${text}</a>`;
  }).join('');
}

function page({ profile, base, current, title, description, body, detail = false }) {
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title ? e(title) + ' · ' : ''}${e(profile.titulo)}</title>
  <meta name="description" content="${e(description || profile.presentacion)}">
  <meta name="theme-color" content="#1a1b26">
  <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${base}assets/site.css">
  <script src="${base}assets/site.js" defer></script>
</head>
<body>
  <a class="skip" href="#contenido">Saltar al contenido</a>
  <header class="top" id="inicio">
    <div class="wrap top-inner">
      <a class="brand" href="${base}index.html"${current === 'home' ? ' aria-current="page"' : ''}>${e(profile.titulo)}</a>
      <nav aria-label="Navegación principal">${navigation(base, current, detail)}</nav>
    </div>
  </header>
  <main id="contenido" data-platform="${current}">${body}</main>
  <footer class="wrap footer"><a href="#inicio">Volver arriba ${icon('up', 14)}</a></footer>
</body>
</html>`;
}

function social(profile) {
  const links = Object.entries(profileLinks).flatMap(([key, label]) => {
    const url = profile.perfiles[key];
    return url ? [`<a href="${e(url)}" rel="me">${label} ${icon('diagonal', 13)}</a>`] : [];
  });
  return links.length ? `<nav class="profile-links" aria-label="Perfiles">${links.join('')}</nav>` : '';
}

function platformIndex(counts) {
  return `<div class="platform-panel">
    <nav class="platform-index" aria-label="Catálogos de máquinas">
      <ul>${Object.entries(platforms).map(([key, label]) => `
        <li data-platform="${key}">
          <a href="./${key}/index.html">
            <span class="platform-name">${label}</span>
            ${icon('arrow', 16)}
            <span class="platform-count">${counts[key] ? machineCount(counts[key]) : 'Sin fichas'}</span>
          </a>
        </li>`).join('')}
      </ul>
    </nav>
    <svg class="htb-figure" viewBox="0 0 192 192" aria-hidden="true" focusable="false">
      <path class="figure-guides" d="M96 11v170M11 96h170"/>
      <g class="figure-orbit">
        <rect class="figure-frame" x="38" y="38" width="116" height="116" rx="15"/>
        <rect class="figure-track" x="49" y="49" width="94" height="94" rx="12"/>
        <circle class="figure-point" cx="74" cy="38" r="2.6"/>
        <circle class="figure-point" cx="154" cy="112" r="2.1"/>
      </g>
      <g class="figure-center">
        <rect class="figure-plate" x="65" y="65" width="62" height="62" rx="10" transform="rotate(45 96 96)"/>
        <path class="figure-cube" d="m96 75 18 10.5v21L96 117l-18-10.5v-21L96 75Zm-18 10.5L96 96l18-10.5M96 96v21"/>
      </g>
    </svg>
    <button type="button" class="motion-toggle" data-motion-toggle aria-label="Pausar animación del cubo" hidden>
      <span class="motion-pause">${icon('pause', 16)}</span><span class="motion-play">${icon('play', 16)}</span>
    </button>
  </div>`;
}

function machineAvatar(machine, base, large = false) {
  const placeholder = `<span class="avatar-fallback">${e(machine.nombre.slice(0, 2).toUpperCase())}</span>`;
  const image = machine.icono
    ? `<img src="${e(base + machine.icono)}" alt="" width="96" height="96"${large ? '' : ' loading="lazy"'}>` : '';
  return `<span class="avatar${large ? ' avatar-large' : ''}" aria-hidden="true">${placeholder}${image}</span>`;
}

function cards(machines, base, heading, indexed = false) {
  const levelColumn = machines.some(machine => machine.level) ? '<span>Dificultad</span>' : '';
  const columns = indexed ? `<div class="catalog-columns" aria-hidden="true"><span>Máquina</span>${levelColumn}</div>` : '';
  return `${columns}<div class="cards${indexed ? ' catalog-rows' : ''}" data-machine-grid>${machines.map(machine => `
    <article class="machine-card" data-machine-card data-topics="${e(machine.temas.join(' '))}" data-difficulty="${e(machine.level)}">
      <a href="${base}${machine.platform}/${machine.slug}/index.html">
        ${machineAvatar(machine, base)}
        <div class="card-content">
          <${heading}>${e(machine.nombre)}</${heading}>
          <p>${e(machine.resumen)}</p>
          ${indexed ? '' : difficulty(machine)}
        </div>
        ${indexed ? difficulty(machine) : ''}
        ${icon('arrow', 15)}
      </a>
    </article>`).join('')}
  </div>`;
}

function search(count) {
  return `<div class="catalog-tools">
    <label class="search">${icon('search', 18)}<span class="sr-only">Buscar máquinas</span><input type="search" placeholder="Buscar por nombre, tema o nivel" autocomplete="off" data-machine-search></label>
    <p class="results" role="status" data-machine-results>${machineCount(count)}</p>
  </div>`;
}

export function home(profile, machines, counts) {
  const featured = Object.entries(platforms).find(([key]) => counts[key]);
  const heading = profile.alias.trim() || 'Máquinas de CTF';
  const selected = profile.destacadas.flatMap(slug => machines.htb.filter(machine => machine.slug === slug));
  const featuredMachines = selected.length ? selected : featured ? machines[featured[0]].slice(0, 6) : [];

  return page({ profile, base: './', current: 'home', title: profile.alias.trim(), body: `
    <div class="wrap">
      <section class="intro" aria-labelledby="titulo-inicio">
        <div>
          <h1 id="titulo-inicio">${e(heading)}</h1>
          <p>${e(profile.presentacion)}</p>
          ${social(profile)}
        </div>
        ${platformIndex(counts)}
      </section>
      ${featured ? `
        <section class="home-catalog" id="catalogo" data-platform="${featured[0]}" aria-labelledby="titulo-catalogo">
          <div class="section-head">
            <h2 id="titulo-catalogo">${featured[1]}</h2>
            <a class="text-link" href="./${featured[0]}/index.html">Ver catálogo ${icon('arrow', 16)}</a>
          </div>
          ${cards(featuredMachines, './', 'h3')}
        </section>` : ''}
    </div>` });
}

const projectDate = new Intl.DateTimeFormat('es-MX', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export function projectsPage(profile, projects) {
  const groups = Object.entries(projectGroups).map(([type, label]) => {
    const selected = projects.filter(item => item.tipo === type);
    if (!selected.length) return '';
    return `<section class="projects-group" aria-labelledby="proyectos-${type}">
      <h2 id="proyectos-${type}">${label}</h2>
      <ul class="project-list">${selected.map(item => `
        <li>
          <div class="project-title">
            <h3>${e(item.nombre)}</h3>
            ${item.fecha ? `<time datetime="${item.fecha}">${projectDate.format(new Date(item.fecha + '-01T00:00:00Z'))}</time>` : ''}
          </div>
          <p>${e(item.resumen)}</p>
          ${item.enlace ? `<a class="text-link" href="${e(item.enlace)}">${type === 'certificacion' ? 'Ver credencial' : 'Ver proyecto'} ${icon('diagonal', 15)}</a>` : ''}
        </li>`).join('')}
      </ul>
    </section>`;
  }).join('');

  return page({ profile, base: '../', current: 'proyectos', title: 'Proyectos y formación', body: `
    <section class="wrap catalog-page projects-page">
      <h1>Proyectos y formación</h1>
      ${groups}
    </section>` });
}

export function catalog(profile, platform, machines) {
  const name = platforms[platform];
  return page({ profile, base: '../', current: platform, title: name, body: `
    <section class="wrap catalog-page" data-catalog>
      <h1>${name}</h1>
      ${machines.length ? `
        ${search(machines.length)}
        ${cards(machines, '../', 'h2', true)}
        <div class="empty" data-no-machines hidden><h2>Sin coincidencias</h2><p>Prueba con otro nombre, tema o nivel.</p></div>
      ` : `<div class="empty"><h2>Aún no hay fichas de ${name}</h2><a class="text-link" href="../${platform === 'htb' ? 'echoctf' : 'htb'}/index.html">Ver máquinas de ${platform === 'htb' ? 'echoCTF' : 'Hack The Box'} ${icon('arrow', 16)}</a></div>`}
    </section>` });
}

export function machinePage(profile, machine) {
  const name = platforms[machine.platform];
  const base = '../../';
  const hasSections = machine.sections.length > 0;
  const links = machine.sections.map(({ id, label }) => `<li><a href="#${id}">${e(label)}</a></li>`).join('');
  const index = hasSections ? `<nav class="article-index" aria-label="En esta ficha">
    <p>En esta ficha</p>
    <ol>${links}</ol>
  </nav>` : '';
  const mobileIndex = hasSections ? `<details class="article-index-mobile">
    <summary>En esta ficha</summary>
    <ol>${links}</ol>
  </details>` : '';
  const sections = machine.sections.map(({ id, body }, position) => {
    const emphasis = position === 0 ? ' section-lead' :
      ['aprendizaje', 'que-deja', 'que-me-llevo'].includes(id) ? ' section-takeaway' : '';
    return `<section class="detail-section${emphasis} markdown" aria-labelledby="${id}">${body}</section>`;
  }).join('');
  const introduction = machine.body.trim() ? `<section class="detail-section markdown" aria-labelledby="sobre">
    <h2 id="sobre">${hasSections ? 'Introducción' : e(machine.articleHeading)}</h2>
    ${machine.body}
  </section>` : '';
  const captures = machine.capturas.length ? `<section class="detail-block" aria-labelledby="capturas">
    <h2 id="capturas">Capturas</h2>
    <div class="captures">${machine.capturas.map(({ src, alt }) => `<a href="${e(base + src)}"><img src="${e(base + src)}" alt="${e(alt)}" loading="lazy"></a>`).join('')}</div>
  </section>` : '';
  return page({ profile, base, current: machine.platform, title: machine.nombre, description: machine.resumen, detail: true, body: `
    <article class="wrap detail">
      <a class="back text-link" href="../index.html">${icon('back', 16)} ${name}</a>
      <header class="detail-heading">
        ${machineAvatar(machine, base, true)}
        <div>
          <h1>${e(machine.nombre)}</h1>
          <p class="detail-description">${e(machine.resumen)}</p>
          ${hasSections || machine.level ? `<div class="detail-meta">${hasSections ? `<span>${e(machine.articleHeading)}</span>` : ''}${difficulty(machine)}</div>` : ''}
        </div>
      </header>
      <div class="detail-grid">
        <div class="detail-main">
          ${mobileIndex}
          ${introduction}
          ${sections}
          ${captures}
        </div>
        <aside class="detail-aside" aria-label="Información de la máquina">
          ${index}
          ${machine.temas.length ? `<h2>Temas</h2><ul class="tags">${machine.temas.map(tag => `<li>${e(tag)}</li>`).join('')}</ul>` : ''}
          ${machine.enlace ? `<a class="text-link source-link" href="${e(machine.enlace)}">Ver en ${name} ${icon('diagonal', 15)}</a>` : ''}
        </aside>
      </div>
    </article>` });
}
