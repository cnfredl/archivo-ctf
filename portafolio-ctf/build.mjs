import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';
import { catalog, escapeHtml, home, machinePage, projectGroups, projectsPage } from './src/render.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = join(root, 'dist');
const source = join(root, 'src');
const articleFormats = {
  htb: { value: 'writeup', heading: 'Writeup', levels: ['easy', 'medium', 'hard', 'insane'] },
  echoctf: { value: 'resena', heading: 'Reseña CTF', levels: ['beginner', 'basic', 'intermediate', 'advanced', 'expert'] }
};
const platforms = Object.keys(articleFormats);

const escapeRawHtml = {
  html({ text }) { return escapeHtml(text); },
  link({ href, tokens }) {
    if (/^(?:[a-z][a-z+.-]*:|\/\/)/i.test(href) && !/^https?:\/\//i.test(href)) return this.parser.parseInline(tokens);
    return false;
  },
  image({ href, text }) {
    if (/^(?:[a-z][a-z+.-]*:|\/\/)/i.test(href) && !/^https?:\/\//i.test(href)) return escapeHtml(text);
    return false;
  }
};
function renderArticle(markdown, formatted) {
  const sections = [];
  const usedIds = new Set(['inicio', 'contenido', 'sobre', 'capturas', 'indice-ficha']);
  const indexedHeadings = new Map();

  function headingId(label) {
    const stem = label.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'seccion';
    let id = stem;
    for (let suffix = 2; usedIds.has(id); suffix += 1) id = `${stem}-${suffix}`;
    usedIds.add(id);
    return id;
  }

  const parser = new Marked({ renderer: {
    ...escapeRawHtml,
    heading(token) {
      const sectionId = indexedHeadings.get(token);
      const id = sectionId ?? headingId(token.text);
      const level = sectionId ? 2 : Math.min(6, Math.max(3, token.depth));
      return `<h${level} id="${id}">${this.parser.parseInline(token.tokens)}</h${level}>\n`;
    }
  }});

  const introduction = [];
  let current = introduction;
  for (const token of parser.lexer(markdown)) {
    if (formatted && token.type === 'heading' && token.depth <= 2) {
      const label = token.text.replace(/[`*_~]/g, '');
      const id = headingId(label);
      current = [];
      sections.push({ id, label, tokens: current });
      indexedHeadings.set(token, id);
    }
    current.push(token);
  }

  return {
    body: parser.parser(introduction),
    sections: sections.map(({ id, label, tokens }) => ({ id, label, body: parser.parser(tokens) }))
  };
}

function publicLink(value, label) {
  if (!value) return '';
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`Enlace inválido en ${label}: ${value}`);
  }
  if (url.protocol !== 'https:') throw new Error(`Usa https:// en ${label}`);
  return url.href;
}

async function asset(value, where) {
  if (!value) return '';
  if (!/^assets\/(?:[\w.-]+\/)*[\w.-]+\.(?:webp|png|jpe?g|svg|gif|avif)$/i.test(value)
      || value.split('/').some(part => part === '.' || part === '..')) {
    throw new Error(`Ruta de imagen inválida en ${where}: ${value}`);
  }
  const information = await stat(join(source, value)).catch(() => null);
  if (!information?.isFile()) throw new Error(`Falta ${value}, indicado en ${where}`);
  return value;
}

function splitDocument(document, path) {
  const front = document.replace(/^\uFEFF/, '').match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/);
  if (!front) throw new Error(`Falta el encabezado entre líneas --- en ${path}`);
  const data = Object.create(null);
  const captures = [];
  for (const line of front[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const property = line.match(/^([a-z]+):\s*(.*)$/);
    if (!property) throw new Error(`Propiedad inválida en ${path}: ${line}`);
    const [, key, value] = property;
    if (key === 'captura') {
      if (value.trim()) captures.push(value);
    } else {
      if (Object.hasOwn(data, key)) throw new Error(`Propiedad repetida en ${path}: ${key}`);
      data[key] = value.trim();
    }
  }
  return { data, captures, markdown: front[2].trim() };
}

async function machine(platform, filename) {
  const slug = filename.slice(0, -3);
  const path = join('contenido', platform, filename);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Nombre de archivo inválido: ${path}`);
  const { data, captures, markdown } = splitDocument(await readFile(join(root, path), 'utf8'), path);
  if (!data.nombre || !data.resumen || !markdown) throw new Error(`Completa el nombre, el resumen y la descripción en ${path}`);
  const [first, ...rest] = data.nombre.toLocaleLowerCase('es');
  const name = first.toLocaleUpperCase('es') + rest.join('');
  const format = articleFormats[platform];
  if (data.formato && data.formato !== format.value) {
    throw new Error(`Usa "formato: ${format.value}" para ${path} o deja el formato vacío para una ficha breve`);
  }
  const level = (data.dificultad || '').toLowerCase();
  if (level && !format.levels.includes(level)) {
    throw new Error(`Dificultad inválida en ${path}. Usa ${format.levels.join(', ')}.`);
  }
  const capturas = await Promise.all(captures.map(async (capture) => {
    const separator = capture.indexOf('|');
    const src = (separator === -1 ? capture : capture.slice(0, separator)).trim();
    const alt = (separator === -1 ? '' : capture.slice(separator + 1)).trim();
    if (!src) throw new Error(`Falta la ruta de una captura en ${path}`);
    return { src: await asset(src, path), alt: alt || `Captura de ${name}` };
  }));
  return {
    platform, slug, capturas,
    nombre: name,
    resumen: data.resumen,
    level,
    articleHeading: data.formato ? format.heading : 'Sobre la máquina',
    ...renderArticle(markdown, Boolean(data.formato)),
    temas: (data.temas || '').split(',').map(tag => tag.trim()).filter(Boolean),
    icono: await asset(data.icono, path),
    enlace: publicLink(data.enlace, path)
  };
}

async function platformMachines(platform) {
  const files = (await readdir(join(root, 'contenido', platform), { withFileTypes: true }))
    .filter(item => item.isFile() && item.name.endsWith('.md'));
  const machines = await Promise.all(files.map(file => machine(platform, file.name)));
  const levels = articleFormats[platform].levels;
  const rank = (level) => level ? levels.indexOf(level) : levels.length;
  return machines.sort((left, right) => {
    const byDifficulty = platform === 'htb' ? rank(left.level) - rank(right.level) : 0;
    return byDifficulty || left.nombre.localeCompare(right.nombre, 'es');
  });
}

async function readProjects() {
  const folder = join('contenido', 'proyectos');
  const files = (await readdir(join(root, folder), { withFileTypes: true }))
    .filter(file => file.isFile() && file.name.endsWith('.md'));
  const entries = await Promise.all(files.map(async file => {
    const path = join(folder, file.name);
    const { data } = splitDocument(await readFile(join(root, path), 'utf8'), path);
    if (!data.nombre || !data.resumen || !Object.hasOwn(projectGroups, data.tipo)) {
      throw new Error(`Completa el nombre, el resumen y el tipo de proyecto en ${path}`);
    }
    const fecha = data.fecha || '';
    if (fecha && !/^\d{4}-(?:0[1-9]|1[0-2])$/.test(fecha)) {
      throw new Error(`Usa AAAA-MM para la fecha de ${path}`);
    }
    return { nombre: data.nombre, resumen: data.resumen, tipo: data.tipo, fecha, enlace: publicLink(data.enlace, path) };
  }));
  return entries.sort((left, right) => right.fecha.localeCompare(left.fecha) || left.nombre.localeCompare(right.nombre, 'es'));
}

async function writePage(parts, page) {
  const directory = join(output, ...parts);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), page);
}

const profile = JSON.parse(await readFile(join(root, 'perfil.json'), 'utf8'));
for (const key of ['titulo', 'presentacion']) {
  if (typeof profile[key] !== 'string' || !profile[key].trim()) throw new Error(`Completa "${key}" en perfil.json`);
}
profile.alias ??= '';
if (typeof profile.alias !== 'string') throw new Error('El alias de perfil.json debe ser texto');
profile.destacadas ??= [];
if (!Array.isArray(profile.destacadas) || !profile.destacadas.every(slug => typeof slug === 'string')) {
  throw new Error('Las destacadas de perfil.json deben ser una lista de nombres de archivo sin la extensión');
}
profile.destacadas = [...new Set(profile.destacadas)];
for (const key of ['linkedin', 'github', 'htb', 'echoctf']) {
  profile.perfiles[key] = publicLink(profile.perfiles[key], `perfil.json, ${key}`);
}

const machines = Object.fromEntries(await Promise.all(platforms.map(async key => [key, await platformMachines(key)])));
const counts = Object.fromEntries(platforms.map(key => [key, machines[key].length]));
const projects = await readProjects();

await rm(output, { recursive: true, force: true });
await mkdir(output);
await Promise.all([
  cp(join(source, 'assets'), join(output, 'assets'), { recursive: true }),
  writeFile(join(output, '.nojekyll'), ''),
  writePage([], home(profile, machines, counts)),
  writePage(['proyectos'], projectsPage(profile, projects)),
  ...platforms.flatMap(key => [
    writePage([key], catalog(profile, key, machines[key])),
    ...machines[key].map(item => writePage([key, item.slug], machinePage(profile, item)))
  ])
]);
console.log(`Sitio generado en dist/ · ${counts.htb} fichas de HTB y ${counts.echoctf} fichas de echoCTF`);
