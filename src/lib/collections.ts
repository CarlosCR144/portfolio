import { getCollection, type CollectionEntry } from 'astro:content';

export type ProjectEntry = CollectionEntry<'projects'>;
export type LabEntry = CollectionEntry<'labs'>;

function sortByOrderAndCode<
  T extends { data: { order: number; code: string } },
>(entries: readonly T[]): T[] {
  return [...entries].sort(
    (a, b) => a.data.order - b.data.order || a.data.code.localeCompare(b.data.code),
  );
}

export async function getSortedProjects(): Promise<ProjectEntry[]> {
  const projects = await getCollection('projects');
  return sortByOrderAndCode(projects);
}

export async function getFeaturedProjects(): Promise<ProjectEntry[]> {
  const projects = await getSortedProjects();
  return projects.filter((project) => project.data.featured);
}

export async function getSortedLabs(): Promise<LabEntry[]> {
  const labs = await getCollection('labs');
  return sortByOrderAndCode(labs);
}
