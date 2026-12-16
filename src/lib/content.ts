import { getCollection } from 'astro:content';

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export async function getThemes() {
  return (await getCollection('themes')).sort(byOrder);
}

export async function getProjects() {
  return (await getCollection('projects')).sort(byOrder);
}

export const kindLabel = { software: 'Software', code: 'Paper code', dataset: 'Dataset' } as const;

export async function getTools(kind?: 'software' | 'code' | 'dataset') {
  const tools = await getCollection('tools', (t) => !kind || t.data.kind === kind);
  return tools.sort(byOrder);
}

export async function getNews() {
  const posts = await getCollection('news', (p) => !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Positions disappear automatically after their `expires` date
// (the site is rebuilt weekly so this takes effect without a commit).
export async function getOpenPositions() {
  const now = Date.now();
  const positions = await getCollection('positions', (p) => p.data.expires.valueOf() >= now);
  return positions.sort((a, b) => a.data.expires.valueOf() - b.data.expires.valueOf());
}

export const peopleGroups = [
  { key: 'pi', label: 'Principal investigators' },
  { key: 'postdoc', label: 'Postdocs' },
  { key: 'phd', label: 'PhD candidates' },
  { key: 'support', label: 'Support staff' },
  { key: 'student', label: 'MSc students & interns' },
] as const;

const surname = (name: string) => name.trim().split(/\s+/).slice(1).join(' ').replace(/^(de|van|van der|van den)\s+/i, '');

export async function getPeople() {
  const people = await getCollection('people');
  return people.sort((a, b) => a.data.order - b.data.order || surname(a.data.name).localeCompare(surname(b.data.name)));
}

// Most recent PhD first.
export async function getAlumni() {
  const alumni = await getCollection('alumni');
  return alumni.sort((a, b) => b.data.phd - a.data.phd || surname(a.data.name).localeCompare(surname(b.data.name)));
}

// Team members with the years they were in the team (bold names in Publications).
export async function getTeamMembers(): Promise<import('./bibtex').Member[]> {
  const current = (await getCollection('people')).map((p) => ({
    names: [p.data.name, ...p.data.aliases],
    from: p.data.since,
  }));
  const alumni = (await getCollection('alumni')).map((a) => ({
    names: [a.data.name, ...a.data.aliases],
    from: a.data.from ?? a.data.phd - 4,
    to: a.data.to ?? a.data.phd,
  }));
  return [...current, ...alumni];
}

export async function getExpertise() {
  return (await getCollection('expertise')).sort(byOrder);
}

export type Thesis = {
  id: string;
  author: string;
  title: string;
  year?: number;
  url?: string;
  institution?: string;
  cover?: import('astro').ImageMetadata;
  ongoing: boolean;
};

// Completed theses from theses.yaml (newest first), plus one "in progress"
// entry per current PhD candidate, using their topic as working title.
export async function getTheses(): Promise<{ ongoing: Thesis[]; completed: Thesis[] }> {
  const completed = (await getCollection('theses'))
    .map((t) => ({ id: t.id, ...t.data, ongoing: false }))
    .sort((a, b) => b.year - a.year || surname(a.author).localeCompare(surname(b.author)));
  const ongoing = (await getPeople())
    .filter((p) => p.data.group === 'phd')
    .map((p) => ({ id: p.id, author: p.data.name, title: p.data.topic ?? 'PhD research', ongoing: true }));
  return { ongoing, completed };
}
