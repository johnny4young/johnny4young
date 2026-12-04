import type { Dictionary } from './en.ts';

export const es: Dictionary = {
  meta: {
    home: {
      title: 'Johnny IV Young · Herramientas útiles para la gente',
      description:
        'Desarrollador de software que crea herramientas rápidas y livianas que resuelven una necesidad real: Gancho, Portavoz, Lingua, Puntovivo y más.',
    },
    projects: {
      title: 'Proyectos · Johnny IV Young',
      description:
        'Todas las herramientas que he creado, para tu Mac, tu negocio, tu código y tus agentes de IA, y dónde conseguir cada una.',
    },
    about: {
      title: 'Sobre mí · Johnny IV Young',
      description:
        'Quién soy, qué me importa cuando construyo software y para qué me contratan.',
    },
    notFound: {
      title: 'Página no encontrada · Johnny IV Young',
      description: 'Esta página no existe.',
    },
  },
  common: {
    skip: 'Saltar al contenido',
    homeAria: 'Johnny IV Young, inicio',
    primaryNav: 'Principal',
    languageSelect: 'Idioma',
    visit: 'Visitar {site}',
    docs: 'Leer la documentación',
    source: 'Ver el código',
    sourceGh: 'Verlo en GitHub',
    tryIt: 'Probarlo en el navegador',
    shotAlt: 'Captura de {name}',
    glossAbbr: 'ing.',
  },
  nav: {
    projects: 'Proyectos',
    about: 'Sobre mí',
  },
  hero: {
    role: 'developer',
    h1: { before: 'Creo ', mark: 'herramientas útiles', after: ' para la gente.' },
    lead: 'Software rápido, liviano y que resuelve una necesidad real, hecho con la IA de hoy donde ayuda.',
    cta1: 'Ver lo que he creado',
    cta2: 'Leer sobre mí',
    fact: '{published} herramientas publicadas, {dev} en desarrollo.',
    dockAria: 'Elige una herramienta para verla',
    pause: 'Pausar la vista previa',
  },
  care: {
    h2: 'Tres cosas que me importan',
    lead: 'Deciden qué construyo y cuándo lo doy por terminado.',
    items: [
      {
        title: 'Útil para alguien',
        text: 'Una herramienta está lista cuando alguien la usa porque le resuelve algo de su día.',
        proof: 'Guarda lo que copias en Mac, iPhone y iPad',
      },
      {
        title: 'IA que sí trabaja',
        text: 'Transcripción, búsqueda y respuestas dentro de la herramienta, corriendo en tu dispositivo cuando se puede.',
        proof: 'Transcribe y resume reuniones en tu Mac',
      },
      {
        title: 'Rápido y liviano',
        text: 'Software optimizado. Abre de una, funciona sin conexión y no estorba.',
        proof: 'Sigue vendiendo cuando se cae el internet',
      },
    ],
  },
  feat: {
    h2: 'Herramientas que puedes usar hoy',
    lead: 'Algunas para empezar. Cada tarjeta te lleva al sitio de la herramienta o a su código.',
  },
  projects: {
    h1: { before: 'Todo lo que he ', mark: 'creado.', after: '' },
    lead: '{published} herramientas publicadas y {dev} en desarrollo, para tu Mac, tu negocio, tu código y tus agentes de IA.',
    filterAria: 'Filtrar proyectos',
    filters: {
      all: 'Todas',
      mac: 'Mac y iPhone',
      biz: 'Negocios',
      dev: 'Developers',
      ai: 'Agentes de IA',
      lab: 'Laboratorio',
    },
    groups: {
      mac: 'Para tu Mac y tu iPhone',
      biz: 'Para tu negocio',
      dev: 'Para developers',
      ai: 'Para agentes de IA',
      lab: 'En el laboratorio',
    },
    badges: {
      dev: 'en desarrollo',
      private: 'privado',
      public: 'público',
    },
  },
  brew: {
    h2: 'Instala con Homebrew',
    lead: 'Las apps de Mac y las herramientas de terminal se instalan desde un solo tap, siempre en la última versión.',
    cta: 'Ver el tap de Homebrew',
    termAria: 'Comandos de Homebrew',
  },
  about: {
    h1: { before: 'Me gusta crear herramientas que terminan en el ', mark: 'día a día de alguien.', after: '' },
    bio: [
      'Soy <b>Johnny IV Young</b>, desarrollador de software. Creo herramientas útiles y uso IA donde las hace mejores.',
      'Me importa el software optimizado: que abra rápido, pese poco en tu máquina y funcione sin conexión.',
      'Lo que me hace feliz es ver que la gente lo usa. Significa que le resolvió algo que necesitaba.',
    ],
    card: {
      name: 'Nombre',
      role: 'Trabajo',
      roleValue: 'Desarrollador de software',
      langs: 'Construye con',
      published: 'Publicado',
      publishedValue: '{published} herramientas, {dev} en desarrollo',
      since: 'Desde 2009',
    },
    client: {
      h2: 'Para qué me contratan',
      items: [
        '<b>APIs y workers</b> en Node.js y NestJS que aguantan tráfico real.',
        '<b>Servicios en Go</b> donde importan la concurrencia, la latencia y el consumo.',
        '<b>Sistemas de IA</b> con tool use, salidas estructuradas y retrieval, hechos para observarse y evaluarse.',
      ],
    },
    how: {
      h2: 'Cómo trabajo',
      items: [
        '<b>Local primero.</b> Tus datos se quedan en tu dispositivo, a menos que tú decidas otra cosa.',
        '<b>Tecnología aburrida, ejecución fina.</b> Herramientas probadas, y la novedad solo donde importa.',
        '<b>La IA es un sistema, no un prompt.</b> Retrieval, evals, guardrails y un fallback determinista.',
      ],
    },
    names: {
      h2: 'Nombres en español que dicen lo que hacen',
      lead: 'Una sola palabra en español para cada una: el trabajo que hace.',
    },
  },
  close: {
    h2: { before: 'Soy más feliz cuando alguien ', mark: 'usa lo que construí.', after: '' },
    x: 'Escribirme por X',
    linkedin: 'Conectar en LinkedIn',
    github: 'Seguir en GitHub',
  },
  notFound: {
    h1: { before: 'Esta página ', mark: 'no está aquí.', after: '' },
    lead: 'Puede que el enlace sea viejo. Todo lo que he creado está a un clic.',
    cta: 'Ver lo que he creado',
  },
};
