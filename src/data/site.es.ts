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
  a11y: {
    skipToContent: 'Saltar al contenido principal',
    mainNavAria: 'Navegación principal',
    mobileNavAria: 'Menú de navegación móvil',
    openMenuAria: 'Abrir menú de navegación',
    closeMenuAria: 'Cerrar menú de navegación',
    homeAria: 'Ir al inicio — Carlos Carrasco',
  },
  identity: {
    name: 'Carlos Carrasco',
    monogram: 'ATLAS // CC',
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
    downloadCvShort: 'CV (PDF)',
    cvHref: '/cv/CV-Carlos-Carrasco.pdf',
    exploreProjects: 'Explorar proyectos',
    viewAllProjects: 'Ver catálogo completo',
    viewAllLabs: 'Ver registro del laboratorio',
    viewProject: 'Ver caso de estudio',
    viewLab: 'Abrir experimento',
    backHome: 'Volver al inicio',
    backToProjects: 'Volver a proyectos',
    backToLab: 'Volver al laboratorio',
    backToTop: 'Volver arriba',
  },
  contact: {
    email: '[PENDIENTE] correo@ejemplo.dev',
    emailLabel: 'Correo electrónico',
    githubUrl: 'https://github.com/CarlosCR144',
    githubLabel: 'GitHub',
    linkedinUrl: '',
    linkedinLabel: 'LinkedIn',
  },
  copyEmail: {
    copyLabel: 'Copiar correo',
    copiedLabel: 'Correo copiado',
    errorLabel: 'No se pudo copiar',
    mailtoLabel: 'Escribir correo',
  },
  sections: {
    hero: {
      eyebrow: '[PENDIENTE] Rol técnico',
      title: 'Carlos Carrasco',
      description:
        '[PENDIENTE] Descripción breve de enfoque profesional y tipo de sistemas desarrollados.',
      astrolabe: {
        figureCode: 'FIG. 01 — OBSERVATORIO',
        caption: 'Carta cenital · Época J2026.0',
        coordsDefault: 'AZ 042.5° · ALT +33.4°',
        ariaLabel: 'Diagrama orbital del observatorio con anillos graduados',
        cardinals: {
          north: 'N',
          east: 'E',
          south: 'S',
          west: 'O',
        },
      },
    },
    about: {
      id: 'sobre-mi',
      title: 'Sobre mí',
      subtitle: '01 // Ficha del Observador',
      sheetCode: 'OBS-01 · ESPECIFICACIÓN',
      sheetHeading: 'Parámetros técnicos',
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
      title: 'Proyectos destacados',
      subtitle: '02 // Sistema Planetario',
      intro:
        'Casos de estudio seleccionados representados en carta orbital o en listado técnico estructurado.',
      viewSwitcherAria: 'Cambiar modo de visualización de proyectos',
      mapViewLabel: 'Vista Mapa',
      listViewLabel: 'Vista Lista',
      mapAriaLabel: 'Carta orbital de proyectos destacados',
      originLabel: 'ATLAS',
      orbitPrefix: 'ÓRBITA',
      activePanelHeading: 'Registro orbital activo',
      selectPlanetAriaPrefix: 'Inspeccionar proyecto en carta orbital:',
    },
    timeline: {
      id: 'trayectoria',
      title: 'Trayectoria',
      subtitle: '03 // Constelación',
      intro:
        'Hitos académicos, práctica profesional y certificaciones trazados como secuencia nodal.',
      legendAria: 'Leyenda de tipos de hito',
      chartCode: 'TRK-03 · SECUENCIA NODAL',
    },
    lab: {
      id: 'lab',
      title: 'Laboratorio técnico',
      subtitle: '04 // Registro de Experimentos',
      intro:
        'Bitácora de demos e islas interactivas montadas en lienzos independientes para preservar el rendimiento.',
    },
    contact: {
      id: 'contacto',
      title: 'Contacto',
      subtitle: '05 // Coordenadas',
      intro:
        'Canales directos para oportunidades laborales, revisión de código y descarga de antecedentes.',
      sheetCode: 'CTC-05 · TRANSMISIÓN DIRECTA',
      channelsHeading: 'Enlaces verificados',
    },
  },
  pages: {
    projects: {
      title: 'Proyectos',
      description:
        'Catálogo filtrable de casos de estudio técnicos y proyectos publicados de Carlos Carrasco.',
      eyebrow: 'ARCHIVO // PROYECTOS',
      heading: 'Catálogo de proyectos',
      intro:
        'Registro completo de sistemas y casos de estudio documentados con contexto, arquitectura y aprendizajes.',
      empty: 'Aún no hay proyectos registrados.',
      filters: {
        ariaLabel: 'Filtrar proyectos por categoría y tecnología',
        categoryLabel: 'Categoría',
        techLabel: 'Tecnología',
        allCategories: 'Todas',
        allTech: 'Todas',
        clearFilters: 'Limpiar filtros',
        countPrefix: 'Mostrando',
        countMiddle: 'de',
        countSuffix: 'proyectos',
        emptyFiltered:
          'Ningún proyecto coincide con la combinación seleccionada de categoría y tecnología.',
      },
    },
    lab: {
      title: 'Laboratorio',
      description:
        'Registro de experimentos técnicos y demos interactivas aisladas.',
      eyebrow: 'BITÁCORA // LABORATORIO',
      heading: 'Registro de experimentos',
      intro:
        'Cada experimento se monta en su propio lienzo aislado para evaluar librerías de animación e interfaz sin penalizar las rutas informativas.',
      empty: 'Aún no hay experimentos registrados.',
      isolatedBadge: 'Lienzo aislado',
    },
    notFound: {
      title: 'Página no encontrada',
      description: 'La ruta solicitada no existe en Portafolio Atlas.',
      code: '404',
      coordinates: 'SECTOR 404 · FUERA DE CARTA',
      heading: 'Coordenada no encontrada',
      message:
        'La dirección consultada no corresponde a ningún registro activo dentro del atlas.',
    },
  },
  caseStudy: {
    metadataHeading: 'Ficha técnica',
    navigationAria: 'Navegación entre casos de estudio',
    prevProject: 'Caso anterior',
    nextProject: 'Siguiente caso',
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
      experiment: 'Experimento',
      library: 'Librería',
      focus: 'Enfoque técnico',
      date: 'Fecha',
      action: 'Lienzo',
    },
    dateLocale: 'es-ES',
    presentLabel: 'Actualidad',
    dateRangeSeparator: '—',
    footer: {
      copyright: 'Carlos Carrasco — Portafolio Atlas',
      colophon: 'Edición Arena Clara · Arquitectura estática',
    },
  },
  labPlaceholder: {
    statusLabel: 'En preparación',
    title: 'Demo interactiva pendiente de implementación',
    message:
      'Este lienzo aislado confirma la hidratación de la isla React. La demo final se incorpora en el Hito 3.',
  },
} as const satisfies SiteDictionary;
