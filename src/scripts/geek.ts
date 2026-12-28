import { GlyphScreen } from './glyphs';

type Dir = { [name: string]: Dir | string[] };
interface Config {
  files: Dir;
  /** file path -> pane id */
  panes: Record<string, string>;
  pages: Record<string, string[]>;
  text: Record<'help' | 'whoami' | 'wake' | 'boot', string[]> &
    Record<'unknown' | 'sandwich' | 'notFound' | 'notDir' | 'isDir' | 'opening' | 'score' | 'snake' | 'matrix' | 'usage', string>;
  classic: string;
  words: string;
}

const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const config: Config = JSON.parse($('[data-config]').textContent!);
const { files, panes, pages, text } = config;
const shell = $('[data-shell]');
const log = $('[data-log]');
const input = $<HTMLInputElement>('[data-input]');
const promptLabel = $('[data-prompt]');
const canvas = $<HTMLCanvasElement>('[data-screen]');
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-file]')];
const views = [...document.querySelectorAll<HTMLElement>('[data-pane]')];
const screen = new GlyphScreen(canvas);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// --- output -----------------------------------------------------------------
function print(...lines: string[]) {
  log.textContent += (log.textContent ? '\n' : '') + lines.join('\n');
  // A long answer gets a taller window.
  shell.toggleAttribute('data-tall', shell.hasAttribute('data-tall') || lines.length > 4);
  log.scrollTop = log.scrollHeight;
}
function clear() {
  log.textContent = '';
  shell.removeAttribute('data-tall');
}
let cwd: string[] = [];
const prompt = () => `guest@pap-os:~${cwd.map((d) => '/' + d).join('')}$`;

// --- panes ------------------------------------------------------------------
const linkFor = (pane: string) => links.find((l) => l.dataset.file === pane);

function select(pane: string, keepHash = false) {
  const link = linkFor(pane);
  if (!link) return;
  links.forEach((l) => (l === link ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
  views.forEach((v) => v.toggleAttribute('data-on', v.dataset.pane === pane));
  const view = views.find((v) => v.dataset.pane === pane)!;
  document.body.toggleAttribute('data-picture', !!view.dataset.art);
  view.scrollTop = 0;
  if (view.dataset.art) screen.show(view.dataset.art, view.dataset.words!);
  if (!keepHash) history.replaceState(null, '', '#' + pane);
}

const home = document.body.hasAttribute('data-home');
if (home) {
  links.forEach((link) => {
    const pane = link.dataset.file!;
    if (!views.some((v) => v.dataset.pane === pane)) return;
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      // First click looks at the file, a second one opens the project.
      if (link.hasAttribute('aria-current')) return;
      e.preventDefault();
      clear();
      print(`${prompt()} cat ${link.dataset.path}`);
      select(pane);
      if ($('main').getBoundingClientRect().top < 0) scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    });
    const art = views.find((v) => v.dataset.pane === pane)!.dataset.art;
    if (art) link.addEventListener('pointerenter', () => screen.preload(art), { once: true });
  });
  const wanted = location.hash.slice(1);
  select(linkFor(wanted) ? wanted : 'me', true);
  addEventListener('hashchange', () => select(location.hash.slice(1), true));
} else {
  screen.show(canvas.dataset.art!, canvas.dataset.words!);
}

// Arrows walk the files; any letter goes to the shell.
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || document.activeElement === input) return;
  if (home && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
    const now = links.findIndex((l) => l.hasAttribute('aria-current'));
    const link = links[(now + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length];
    e.preventDefault();
    link.focus();
    if (views.some((v) => v.dataset.pane === link.dataset.file)) link.click();
    else links.forEach((l) => l.toggleAttribute('aria-current', l === link));
  } else if (/^[a-z]$/i.test(e.key)) input.focus();
});

// --- files ------------------------------------------------------------------
const isDir = (e: Dir | string[] | null): e is Dir => !!e && !Array.isArray(e);

function resolve(arg: string): string[] {
  const out = /^[~/]/.test(arg) ? [] : cwd.slice();
  arg.replace(/^~/, '').split('/').forEach((part) => {
    if (part === '..') out.pop();
    else if (part && part !== '.') out.push(part);
  });
  return out;
}
function entry(path: string[]): Dir | string[] | null {
  let node: Dir | string[] = files;
  for (const part of path) {
    if (!isDir(node) || !Object.hasOwn(node, part)) return null;
    node = node[part];
  }
  return node;
}
const names = (dir: Dir) => Object.keys(dir).sort().map((n) => (isDir(dir[n]) ? n + '/' : n));
// "heroia", "heroia.txt" and "projects/heroia.txt" all mean the same project.
function findPane(arg: string): string | undefined {
  const name = arg.toLowerCase().replace(/^.*\//, '').replace(/\.txt$/, '').replace('vaultkeeeper', 'vaultkeeper');
  const path = Object.keys(panes).find((p) => p.replace(/^.*\//, '').replace(/\.txt$/, '') === name);
  return path && panes[path];
}

// --- commands ---------------------------------------------------------------
const go = (href: string) => {
  print(`${text.opening} ${href}`);
  setTimeout(() => (location.href = href), 250);
};
function open(arg: string) {
  const link = linkFor(findPane(arg) ?? '');
  if (!arg) return print(text.usage + ' open boothforge');
  if (!link) return print(`open: ${text.notFound} ${arg}`);
  go(link.href);
}

const commands: Record<string, (arg: string) => void> = {
  help: () => print(...text.help),
  whoami: () => {
    print(...text.whoami);
    if (home) select('me');
  },
  ls(arg) {
    const words = arg.split(/\s+/).filter(Boolean);
    const target = words.find((w) => !w.startsWith('-')) ?? '';
    const found = entry(resolve(target));
    if (!found) return print(`ls: ${text.notFound} ${target}`);
    const list = isDir(found) ? names(found) : [target];
    if (words.some((w) => /^-\w*l/.test(w))) print(...list.map((n) => `${n.endsWith('/') ? 'drwxr-xr-x' : '-rw-r--r--'}  guest  ${n}`));
    else print(list.join('  '));
  },
  cd(arg) {
    const path = resolve(arg || '~');
    const found = entry(path);
    if (!found) return print(`cd: ${text.notFound} ${arg}`);
    if (!isDir(found)) return print(`cd: ${text.notDir} ${arg}`);
    cwd = path;
  },
  cat(arg) {
    if (!arg) return print(text.usage + ' cat projects/heroia.txt');
    const found = entry(resolve(arg));
    if (!found) return print(`cat: ${text.notFound} ${arg}`);
    if (isDir(found)) return print(`cat: ${text.isDir} ${arg}`);
    print(...found);
    const pane = panes[resolve(arg).join('/')];
    if (home && pane) select(pane);
  },
  open,
  cv: () => print(...(files['cv.txt'] as string[])),
  projects() {
    cwd = ['projects'];
    commands.ls('');
  },
  contact: () => print(...(files['contact.txt'] as string[])),
  browse(arg) {
    const key = (arg || 'home').toLowerCase().replace(/\.(com|app)$/, '').replace(/^vaultkeeper/, 'vaultkeeeper');
    print(...(pages[key] ?? ['404']));
  },
  theme: () => nextTheme(),
  snake() {
    if (!canvas.clientWidth) select('me');
    print(text.snake);
    input.blur();
    canvas.scrollIntoView({ block: 'nearest' });
    requestAnimationFrame(() => screen.snake(config.words).then((n) => print(`${text.score} ${n}`)));
  },
  matrix() {
    print(...text.wake, text.matrix);
    setTimeout(rain, 900);
  },
  clear,
  exit: () => go(config.classic),
};

const past: string[] = [];
let at = 0;
function run(raw: string) {
  print(`${prompt()} ${raw}`);
  const line = raw.trim();
  if (!line) return;
  past.push(raw);
  at = past.length;
  const [verb, ...rest] = line.split(/\s+/);
  const name = verb.toLowerCase();
  if (/^sudo /i.test(line)) print(text.sandwich);
  else if (Object.hasOwn(commands, name)) commands[name](rest.join(' '));
  else if (findPane(verb)) open(verb);
  else print(`${verb}: ${text.unknown}`);
  promptLabel.textContent = prompt();
}

// One match: complete it. Several: complete what they share, or list them.
function complete(value: string): string {
  const line = value.trimStart();
  const cut = line.lastIndexOf(' ') + 1;
  const word = line.slice(cut);
  const verb = cut ? line.split(/\s+/)[0].toLowerCase() : '';
  let head = line.slice(0, cut);
  let stem = word;
  let options: string[] = [];
  if (!cut) options = Object.keys(commands);
  else if (verb === 'browse') options = Object.keys(pages).filter((n) => n !== 'home');
  else if (verb === 'open') options = names(files.projects as Dir).map((n) => n.replace('.txt', ''));
  else if (['ls', 'cd', 'cat'].includes(verb)) {
    const slash = word.lastIndexOf('/') + 1;
    head += word.slice(0, slash);
    stem = word.slice(slash);
    const dir = entry(resolve(word.slice(0, slash)));
    if (isDir(dir)) options = names(dir).filter((n) => verb !== 'cd' || n.endsWith('/'));
  }
  const found = options.filter((n) => n.toLowerCase().startsWith(stem.toLowerCase()));
  if (!found.length) return value;
  if (found.length === 1) return head + found[0] + (found[0].endsWith('/') ? '' : ' ');
  let shared = found[0];
  found.forEach((n) => {
    while (!n.startsWith(shared)) shared = shared.slice(0, -1);
  });
  if (shared.length > stem.length) return head + shared;
  print(`${prompt()} ${value}`, found.join('  '));
  return value;
}

$<HTMLFormElement>('[data-form]').addEventListener('submit', (e) => {
  e.preventDefault();
  const value = input.value;
  input.value = '';
  run(value);
});
input.addEventListener('keydown', (e) => {
  // On an empty line Tab keeps moving the focus, for keyboard users.
  if (e.key === 'Tab' && !e.shiftKey && input.value.trim()) {
    e.preventDefault();
    input.value = complete(input.value);
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault();
    at = Math.max(0, Math.min(past.length, at + (e.key === 'ArrowUp' ? -1 : 1)));
    input.value = past[at] ?? '';
  } else if (e.key === 'Escape') input.blur();
});
document.querySelectorAll<HTMLElement>('[data-run]').forEach((b) => b.addEventListener('click', () => run(b.dataset.run!)));

// --- theme ------------------------------------------------------------------
const THEMES = ['green', 'amber', 'paper-green', 'paper-purple'];
const lamp = $('[data-theme-toggle]');
function face() {
  const theme = document.documentElement.dataset.theme!;
  $('[data-face]').textContent = theme.startsWith('paper') ? '[■_■]' : '[•_•]';
  lamp.setAttribute('aria-label', lamp.getAttribute('data-' + theme)!);
}
function nextTheme() {
  const root = document.documentElement;
  root.dataset.theme = THEMES[(THEMES.indexOf(root.dataset.theme!) + 1) % THEMES.length];
  try {
    localStorage.setItem('pap-theme', root.dataset.theme);
  } catch {
    /* storage unavailable */
  }
  face();
}
lamp.addEventListener('click', nextTheme);
face();

// --- matrix -----------------------------------------------------------------
function rain() {
  const sheet = document.createElement('canvas');
  sheet.className = 'rain';
  document.body.append(sheet);
  const c = sheet.getContext('2d')!;
  const w = (sheet.width = innerWidth);
  const h = (sheet.height = innerHeight);
  const signs = 'アイウエオカキクケコサシスセソ0123456789' + config.words;
  const drops = Array.from({ length: Math.ceil(w / 16) }, () => Math.floor(Math.random() * -30));
  const color = getComputedStyle(document.body).getPropertyValue('--screen-ink');
  const timer = setInterval(() => {
    c.fillStyle = 'rgba(2, 12, 8, 0.12)';
    c.fillRect(0, 0, w, h);
    c.fillStyle = color;
    c.font = '16px "Departure Mono", monospace';
    drops.forEach((y, i) => {
      c.fillText(signs[Math.floor(Math.random() * signs.length)], i * 16, y * 16);
      drops[i] = y * 16 > h && Math.random() > 0.975 ? 0 : y + 1;
    });
  }, 45);
  const stop = () => {
    clearInterval(timer);
    sheet.remove();
    removeEventListener('keydown', stop);
  };
  setTimeout(() => {
    addEventListener('keydown', stop);
    sheet.addEventListener('click', stop);
  }, 300);
}

// --- start ------------------------------------------------------------------
// The first visit prints the start-up lines while the picture draws itself. Nothing blocks the page.
let booted = true;
try {
  booted = sessionStorage.getItem('pap-booted') === '1';
  sessionStorage.setItem('pap-booted', '1');
} catch {
  /* storage unavailable */
}
promptLabel.textContent = prompt();
if (booted || still) print(text.boot.at(-1)!);
else
  text.boot.forEach((line, i) =>
    setTimeout(() => {
      if (i === text.boot.length - 1) clear();
      print(line);
    }, i * 330),
  );
