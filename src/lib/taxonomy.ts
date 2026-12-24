export const PROJECT_STATUSES = [
  'publicado',
  'en-mejora',
  'en-desarrollo',
  'archivado',
] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROJECT_CATEGORIES = [
  'fullstack',
  'frontend',
  'mobile',
  'cloud',
  'academico',
] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PLANET_STYLES = [
  'ringed',
  'moons',
  'geometric',
  'satellite',
] as const;
export type PlanetStyle = (typeof PLANET_STYLES)[number];

export const LAB_LIBRARIES = [
  'AnimeJS',
  'ReactBits',
  'Parallax CSS',
  'SVG/Canvas',
] as const;
export type LabLibrary = (typeof LAB_LIBRARIES)[number];
