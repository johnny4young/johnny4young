/**
 * Every project the site shows. Plain data with no imports, so the node tests
 * can load it without Astro.
 */

export type Lang = 'en' | 'es';
export type Text = Record<Lang, string>;
export type GroupId = 'mac' | 'biz' | 'dev' | 'ai' | 'lab';
export type Badge = 'dev' | 'private' | 'public';

export interface Project {
  id: string;
  name: string;
  /** Shorter name for the names band. */
  short?: string;
  group: GroupId;
  /** Product colour: tints the card, the stage and the hero light. */
  color: string;
  /** File in public/icons. Projects without one show `glyph`. */
  icon?: string;
  /** The icon is a line mark that needs its own dark ground. */
  iconPad?: boolean;
  glyph?: string;
  /** Screenshot stem in src/assets/shots. */
  shot?: string;
  /** Own site or docs. Without it the card links to GitHub. */
  site?: { label: string; url: string; kind: 'site' | 'docs' };
  /** A second destination, such as a hosted demo. */
  demo?: string;
  /** owner/name on GitHub. */
  repo?: string;
  version?: string;
  badge?: Badge;
  /** Position among the six featured on the home page. */
  pin?: number;
  /** The Spanish word the tool is named with. */
  word?: { gloss: string; ipa: string; pos: string };
  need: Text;
  desc: Text;
}

export const GITHUB = 'https://github.com/';

export const GROUPS: readonly GroupId[] = ['mac', 'biz', 'dev', 'ai', 'lab'];

export const GROUP_COLS: Record<GroupId, number> = { mac: 2, biz: 1, dev: 3, ai: 3, lab: 4 };

export const PROJECTS: readonly Project[] = [
  {
    id: 'gancho',
    name: 'Gancho',
    group: 'mac',
    color: '#43D267',
    icon: 'gancho.svg',
    shot: 'gancho',
    site: { label: 'gancho.app', url: 'https://gancho.app', kind: 'site' },
    repo: 'johnny4young/gancho',
    version: 'v0.12.0',
    pin: 2,
    word: { gloss: 'hook', ipa: '/ˈɡan.tʃo/', pos: 'm.' },
    need: {
      en: 'Find anything you ever copied.',
      es: 'Encuentra todo lo que alguna vez copiaste.',
    },
    desc: {
      en: 'Clipboard history and snippet library for Mac, iPhone, and iPad. Full-text search, on-device OCR, and questions answered from what you copied. Syncs through your own iCloud.',
      es: 'Historial del portapapeles y biblioteca de snippets para Mac, iPhone y iPad. Búsqueda de texto completo, OCR en el dispositivo y respuestas a partir de lo que copiaste. Sincroniza por tu propio iCloud.',
    },
  },
  {
    id: 'portavoz',
    name: 'Portavoz',
    group: 'mac',
    color: '#7DA1F6',
    icon: 'portavoz.svg',
    shot: 'portavoz',
    site: { label: 'portavoz.app', url: 'https://portavoz.app', kind: 'site' },
    repo: 'johnny4young/portavoz',
    version: 'v2.4.0',
    pin: 1,
    word: { gloss: 'spokesperson', ipa: '/poɾ.taˈβos/', pos: 'm., f.' },
    need: {
      en: 'Remember who said what in every meeting.',
      es: 'Recuerda quién dijo qué en cada reunión.',
    },
    desc: {
      en: 'Meeting assistant with live transcription, speaker separation, and bilingual summaries, all on your Mac. A local MCP server lets your AI tools ask what you agreed to.',
      es: 'Asistente de reuniones con transcripción en vivo, separación de hablantes y resúmenes bilingües, todo en tu Mac. Un servidor MCP local deja que tus herramientas de IA pregunten qué acordaste.',
    },
  },
  {
    id: 'secreteo',
    name: 'Secreteo',
    group: 'mac',
    color: '#E0854F',
    icon: 'secreteo.svg',
    shot: 'secreteo',
    site: { label: 'secreteo.app', url: 'https://secreteo.app', kind: 'site' },
    repo: 'johnny4young/secreteo',
    version: 'v1.4.0',
    word: { gloss: 'whispering', ipa: '/se.kɾeˈte.o/', pos: 'm.' },
    need: {
      en: 'Talk, and your Mac types it.',
      es: 'Habla y tu Mac lo escribe.',
    },
    desc: {
      en: 'Dictation from the menu bar. Hold a key, speak, and the text lands where your cursor is. Speech recognition runs on your Mac.',
      es: 'Dictado desde la barra de menús. Mantén una tecla, habla y el texto cae donde está tu cursor. El reconocimiento de voz corre en tu Mac.',
    },
  },
  {
    id: 'vitrine',
    name: 'Vitrine',
    group: 'mac',
    color: '#7C8CFF',
    icon: 'vitrine.png',
    shot: 'vitrine',
    site: { label: 'vitrineframe.app', url: 'https://vitrineframe.app', kind: 'site' },
    repo: 'johnny4young/vitrine',
    version: 'v2.1.0',
    need: {
      en: 'Turn code into images worth sharing.',
      es: 'Convierte código en imágenes para compartir.',
    },
    desc: {
      en: 'Turns code and terminal output into share-ready images. <code>vgrab htop</code> captures a full-screen terminal app as the frame you saw.',
      es: 'Convierte código y salida de terminal en imágenes listas para compartir. <code>vgrab htop</code> captura una app de terminal a pantalla completa como el cuadro que viste.',
    },
  },
  {
    id: 'puntovivo',
    name: 'Puntovivo',
    group: 'biz',
    color: '#4F86EE',
    icon: 'puntovivo.svg',
    shot: 'puntovivo',
    site: { label: 'puntovivo.app', url: 'https://puntovivo.app', kind: 'site' },
    repo: 'johnny4young/puntovivo',
    version: 'v1.21.0',
    pin: 4,
    need: {
      en: 'Keep the store selling when the internet drops.',
      es: 'Tu tienda sigue vendiendo aunque se caiga el internet.',
    },
    desc: {
      en: 'Point of sale for Latin American retail, starting with Colombia. Checkout, cash sessions, per-site stock, and fiscal documents run on an encrypted local database.',
      es: 'Punto de venta para comercios en Latinoamérica, empezando por Colombia. Cobro, control de caja, inventario por sede y documentos fiscales corren en una base de datos local cifrada.',
    },
  },
  {
    id: 'lingua',
    name: 'Lingua',
    group: 'dev',
    color: '#00BFDF',
    icon: 'lingua.svg',
    shot: 'lingua',
    site: { label: 'linguacode.dev', url: 'https://linguacode.dev', kind: 'site' },
    demo: 'https://app.linguacode.dev',
    repo: 'johnny4young/lingua',
    version: 'v2.5.0',
    pin: 3,
    need: {
      en: 'Run code in seven languages, right away.',
      es: 'Corre código en siete lenguajes, al instante.',
    },
    desc: {
      en: 'Offline-first code runner and scratchpad for JavaScript, TypeScript, Python, Go, Rust, Ruby, and SQL, with a debugger, an HTTP client, a database client, and notebooks in one app.',
      es: 'Ejecutor de código y bloc de pruebas offline-first para JavaScript, TypeScript, Python, Go, Rust, Ruby y SQL, con depurador, cliente HTTP, cliente de bases de datos y notebooks en una sola app.',
    },
  },
  {
    id: 'centinela',
    name: 'Centinela',
    group: 'dev',
    color: '#FF6A4D',
    icon: 'centinela.svg',
    repo: 'johnny4young/centinela',
    version: 'v1.12.1',
    word: { gloss: 'sentinel', ipa: '/sen.tiˈne.la/', pos: 'm., f.' },
    need: {
      en: 'Give every outside pull request a first review.',
      es: 'Dale una primera revisión a cada pull request externo.',
    },
    desc: {
      en: 'GitHub Action for first-pass review and triage of external pull requests and issues. Safety and hygiene checks, plus optional Claude reviews that learn from maintainer feedback.',
      es: 'GitHub Action para la primera revisión y el triage de pull requests e issues externos. Chequeos de seguridad e higiene, más revisiones opcionales con Claude que aprenden del feedback de los maintainers.',
    },
  },
  {
    id: 'gos',
    name: 'gos',
    group: 'dev',
    color: '#38BDF8',
    glyph: 'gos',
    shot: 'gos',
    repo: 'johnny4young/gos',
    version: 'v1.12.0',
    need: {
      en: 'Switch Go versions in seconds.',
      es: 'Cambia de versión de Go en segundos.',
    },
    desc: {
      en: 'Installs and switches Go versions with one Bash script, no dependencies and checksum-verified downloads. macOS, Linux, Windows, and BSD.',
      es: 'Instala y cambia versiones de Go con un solo script de Bash, sin dependencias y con descargas verificadas por checksum. macOS, Linux, Windows y BSD.',
    },
  },
  {
    id: 'stagewright',
    name: 'electron-stagewright',
    short: 'Stagewright',
    group: 'ai',
    color: '#F0B552',
    icon: 'stagewright.svg',
    iconPad: true,
    shot: 'stagewright',
    site: { label: 'docs', url: 'https://electron-stagewright.github.io/electron-stagewright/', kind: 'docs' },
    repo: 'electron-stagewright/electron-stagewright',
    version: 'v0.11.0',
    pin: 6,
    need: {
      en: 'Let AI agents test real desktop apps.',
      es: 'Deja que los agentes de IA prueben apps de escritorio reales.',
    },
    desc: {
      en: 'Lets coding agents drive real Electron apps the way Playwright drives browsers, with accessibility-tree queries, retrying assertions, and replayable session traces.',
      es: 'Deja que los agentes de código manejen apps reales de Electron como Playwright maneja navegadores, con consultas al árbol de accesibilidad, aserciones con reintentos y trazas reproducibles.',
    },
  },
  {
    id: 'relevo',
    name: 'Relevo',
    group: 'ai',
    color: '#F27D8C',
    glyph: 're',
    shot: 'relevo',
    repo: 'johnny4young/herdr-relevo',
    version: 'v0.25.0',
    pin: 5,
    word: { gloss: 'relay', ipa: '/reˈle.βo/', pos: 'm.' },
    need: {
      en: 'Know whose turn it is across your coding agents.',
      es: 'Ten claro a quién le toca entre tus agentes de código.',
    },
    desc: {
      en: 'A Herdr layout for running coding agents across several Claude accounts. One inbox covers agents, pull requests, and reviews.',
      es: 'Un layout de Herdr para correr agentes de código en varias cuentas de Claude. Una sola bandeja cubre agentes, pull requests y revisiones.',
    },
  },
  {
    id: 'janusly',
    name: 'Janusly',
    group: 'ai',
    color: '#2FA8DC',
    icon: 'janusly.svg',
    shot: 'janusly',
    site: { label: 'janusly.app', url: 'https://janusly.app', kind: 'site' },
    repo: 'johnny4young/janusly',
    badge: 'dev',
    need: {
      en: 'Let AI run business workflows, with your approval.',
      es: 'Deja que la IA corra flujos de negocio, con tu aprobación.',
    },
    desc: {
      en: 'AI operator in one Go executable. It designs, runs, and recovers workflows on PostgreSQL, and a person approves before anything changes.',
      es: 'Operador de IA en un solo ejecutable de Go. Diseña, corre y recupera flujos sobre PostgreSQL, y una persona aprueba antes de que algo cambie.',
    },
  },
  {
    id: 'melosensei',
    name: 'MeloSensei',
    group: 'lab',
    color: '#67E8F9',
    glyph: 'ms',
    badge: 'private',
    need: {
      en: 'A piano coach for iPad.',
      es: 'Un profesor de piano para iPad.',
    },
    desc: {
      en: 'You play short pieces on your own keyboard. It listens over MIDI and gives one correction at a time.',
      es: 'Tocas piezas cortas en tu propio teclado. Escucha por MIDI y te da una corrección a la vez.',
    },
  },
  {
    id: 'herdr-secreteo',
    name: 'herdr-secreteo',
    group: 'lab',
    color: '#E0854F',
    glyph: 'hs',
    badge: 'private',
    need: {
      en: 'Voice commands for coding agents.',
      es: 'Comandos de voz para agentes de código.',
    },
    desc: {
      en: 'Say "codex: add tests for the parser" and it picks the right agent. Today it is an offline preview.',
      es: 'Dices «codex: add tests for the parser» y elige el agente correcto. Hoy es un preview offline.',
    },
  },
  {
    id: 'vetcare',
    name: 'VetCare',
    group: 'lab',
    color: '#34D399',
    glyph: 'vc',
    badge: 'private',
    need: {
      en: 'Clinic management for veterinary practices.',
      es: 'Gestión de clínicas para veterinarias.',
    },
    desc: {
      en: 'Reception and scheduling, medical records, hospital, pharmacy and cash register, grooming, and a portal for pet owners.',
      es: 'Recepción y agenda, historias clínicas, hospital, farmacia y caja, peluquería y un portal para los dueños de mascotas.',
    },
  },
  {
    id: 'local-model-store',
    name: 'local-model-store',
    group: 'lab',
    color: '#A3A3A3',
    glyph: 'lm',
    repo: 'johnny4young/local-model-store',
    badge: 'public',
    need: {
      en: 'One shared store for local AI models.',
      es: 'Un solo almacén para modelos de IA locales.',
    },
    desc: {
      en: 'A model downloads once, even when several of my apps need it.',
      es: 'Un modelo se descarga una vez, aunque varias de mis apps lo necesiten.',
    },
  },
];

/** Everything outside the lab: the tools the dock and the names band show. */
export const SHIPPED = PROJECTS.filter((p) => p.group !== 'lab');

export const FEATURED = PROJECTS.filter((p) => p.pin).sort((a, b) => (a.pin ?? 0) - (b.pin ?? 0));

export const NAMED = PROJECTS.filter((p) => p.word);

/** The counts the copy quotes, so a new release never leaves a stale number. */
export const COUNTS = {
  published: SHIPPED.filter((p) => p.version).length,
  dev: SHIPPED.filter((p) => p.badge === 'dev').length,
  named: NAMED.length,
  featured: FEATURED.length,
} as const;

export function projectById(id: string): Project {
  const found = PROJECTS.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown project: ${id}`);
  return found;
}

export function repoUrl(p: Project): string | undefined {
  return p.repo ? `${GITHUB}${p.repo}` : undefined;
}

/** Where the main button of a project goes: its own site, else GitHub. */
export function primaryUrl(p: Project): string | undefined {
  return p.site?.url ?? repoUrl(p);
}
