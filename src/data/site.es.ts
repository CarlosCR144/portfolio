import type { SiteDictionary } from './types';

export const site = {
  meta: {
    lang: 'es',
    siteTitle: 'Carlos Carrasco — Portafolio Atlas',
    titleSeparator: ' | ',
    description:
      '[PENDIENTE] Portafolio profesional de Carlos Carrasco: proyectos de software, trayectoria y laboratorio técnico.',
    ogType: 'website',
  },
  identity: {
    name: 'Carlos Carrasco',
    role: '[PENDIENTE] Rol / especialidad principal',
    tagline: '[PENDIENTE] Propuesta de valor en dos líneas.',
  },
  nav: [
    { label: 'Proyectos', href: '/#proyectos' },
    { label: 'Trayectoria', href: '/#trayectoria' },
    { label: 'Lab', href: '/#lab' },
    { label: 'Contacto', href: '/#contacto' },
  ],
  cta: {
    downloadCv: 'Descargar CV (PDF)',
    cvHref: '/cv/CV-Carlos-Carrasco.pdf',
    exploreProjects: 'Explorar proyectos',
    viewAllProjects: 'Ver todos los proyectos',
    viewAllLabs: 'Ver todo el laboratorio',
    viewProject: 'Ver caso de estudio',
    viewLab: 'Abrir experimento',
    backHome: 'Volver al inicio',
    backToProjects: 'Volver a proyectos',
    backToLab: 'Volver al laboratorio',
  },
  contact: {
    email: '[PENDIENTE] correo@ejemplo.dev',
    emailLabel: 'Correo electrónico',
    githubUrl: 'https://github.com/CarlosCR144',
    githubLabel: 'GitHub',
    linkedinUrl: '',
    linkedinLabel: 'LinkedIn',
  },
  sections: {
    hero: {
      eyebrow: '[PENDIENTE] Rol técnico',
      title: 'Carlos Carrasco',
      description:
        '[PENDIENTE] Descripción breve de enfoque profesional y tipo de sistemas desarrollados.',
    },
    about: {
      id: 'sobre-mi',
      title: 'Sobre mí',
      subtitle: 'Ficha del Observador',
      summary:
        '[PENDIENTE] Resumen breve de perfil profesional, experiencia práctica y objetivos.',
      fields: [
        { label: 'Enfoque', value: '[PENDIENTE] Enfoque principal' },
        { label: 'Formación', value: '[PENDIENTE] Carrera e institución' },
        { label: 'Certificaciones', value: '[PENDIENTE] Certificaciones vigentes' },
        { label: 'Stack principal', value: '[PENDIENTE] Lenguajes y frameworks' },
        { label: 'Herramientas', value: '[PENDIENTE] Cloud, contenedores y tooling' },
      ],
    },
    projects: {
      id: 'proyectos',
      title: 'Proyectos',
      subtitle: 'Sistema Planetario',
    },
    timeline: {
      id: 'trayectoria',
      title: 'Trayectoria',
      subtitle: 'Constelación',
    },
    lab: {
      id: 'lab',
      title: 'Laboratorio',
      subtitle: 'Registro de Experimentos',
    },
    contact: {
      id: 'contacto',
      title: 'Contacto',
      subtitle: 'Coordenadas',
    },
  },
  pages: {
    projects: {
      title: 'Proyectos',
      description:
        'Catálogo de casos de estudio técnicos y proyectos publicados de Carlos Carrasco.',
      heading: 'Catálogo de proyectos',
      intro: 'Registro completo de proyectos documentados en casos de estudio.',
      empty: 'Aún no hay proyectos registrados.',
    },
    lab: {
      title: 'Laboratorio',
      description:
        'Registro de experimentos técnicos y demos interactivas aisladas.',
      heading: 'Registro de experimentos',
      intro: 'Demos interactivas montadas de forma aislada en su propia ruta.',
      empty: 'Aún no hay experimentos registrados.',
    },
    notFound: {
      title: 'Página no encontrada',
      description: 'La ruta solicitada no existe en Portafolio Atlas.',
      code: '404',
      heading: 'Coordenada no encontrada',
      message:
        'La página que buscas no existe o fue movida a otra dirección.',
    },
  },
  labels: {
    status: {
      publicado: 'Publicado',
      'en-mejora': 'En mejora',
      'en-desarrollo': 'En desarrollo',
      archivado: 'Archivado',
    },
    category: {
      fullstack: 'Full-stack',
      frontend: 'Frontend',
      mobile: 'Mobile',
      cloud: 'Cloud',
      academico: 'Académico',
    },
    library: {
      AnimeJS: 'Anime.js',
      ReactBits: 'ReactBits',
      'Parallax CSS': 'Parallax CSS',
      'SVG/Canvas': 'SVG / Canvas',
    },
    timelineKind: {
      academico: 'Académico',
      profesional: 'Profesional',
      certificacion: 'Certificación',
    },
    projectFields: {
      code: 'Código',
      status: 'Estado',
      category: 'Categoría',
      date: 'Fecha',
      stack: 'Stack',
      repo: 'Repositorio',
      demo: 'Demo en vivo',
    },
    labFields: {
      code: 'Código',
      library: 'Librería',
      focus: 'Enfoque',
      date: 'Fecha',
    },
    dateLocale: 'es-ES',
    presentLabel: 'Actualidad',
    dateRangeSeparator: '—',
    footer: {
      copyright: 'Carlos Carrasco — Portafolio Atlas',
    },
  },
  labPlaceholder: {
    statusLabel: 'En preparación',
    title: 'Demo interactiva pendiente de implementación',
    message:
      'Este lienzo aislado confirma la hidratación de la isla React. La demo final se incorpora en el Hito 3.',
  },
} as const satisfies SiteDictionary;
