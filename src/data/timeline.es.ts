import type { TimelineNode } from './types';

export const timeline = [
  {
    id: 'formacion-base',
    kind: 'academico',
    title: '[PENDIENTE] Título o carrera cursada',
    organization: '[PENDIENTE] Institución educativa',
    start: '[PENDIENTE] Año inicio',
    end: '[PENDIENTE] Año término',
    description: '[PENDIENTE] Principales áreas de estudio y proyecto de título.',
  },
  {
    id: 'practica-telleva',
    kind: 'profesional',
    title: '[PENDIENTE] Práctica profesional',
    organization: '[PENDIENTE] Organización',
    start: '[PENDIENTE] Mes/Año inicio',
    end: '[PENDIENTE] Mes/Año término',
    description:
      '[PENDIENTE] Alcance técnico del trabajo realizado en el caso de estudio TeLleva.',
  },
  {
    id: 'certificacion-pendiente',
    kind: 'certificacion',
    title: '[PENDIENTE] Certificación técnica',
    organization: '[PENDIENTE] Entidad emisora',
    start: '[PENDIENTE] Año',
    description: '[PENDIENTE] Dominio o competencias acreditadas.',
  },
] as const satisfies readonly TimelineNode[];
