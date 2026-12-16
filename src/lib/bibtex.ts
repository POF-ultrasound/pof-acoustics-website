// Minimal BibTeX reader for src/content/publications.bib.
// Handles the Crossref-style entries we store; not a general BibTeX parser.
import fs from 'node:fs';
import path from 'node:path';

export interface Author {
  first: string;
  last: string;
  // Display form, e.g. "C. L. de Korte". Same spelling across all publications.
  name: string;
}

export interface Publication {
  key: string;
  type: string;
  title: string;
  authors: Author[];
  venue: string;
  year: number;
  volume?: string;
  number?: string;
  pages?: string;
  doi?: string;
  pdf?: string;
  code?: string;
  data?: string;
  themes: string[];
}

const BIB_PATH = path.resolve('src/content/publications.bib');

function readValue(src: string, i: number): [string, number] {
  if (src[i] === '{') {
    let depth = 0;
    let j = i;
    for (; j < src.length; j++) {
      if (src[j] === '{') depth++;
      else if (src[j] === '}' && --depth === 0) break;
    }
    return [src.slice(i + 1, j), j + 1];
  }
  if (src[i] === '"') {
    const j = src.indexOf('"', i + 1);
    return [src.slice(i + 1, j), j + 1];
  }
  const m = /[,}\n]/.exec(src.slice(i));
  const j = m ? i + m.index : src.length;
  return [src.slice(i, j).trim(), j];
}

function parseEntries(src: string): { type: string; key: string; fields: Record<string, string> }[] {
  const entries = [];
  // Drop whole-line % comments.
  src = src.replace(/^\s*%.*$/gm, '');
  const head = /@(\w+)\s*\{\s*([^,\s]+)\s*,/g;
  let m: RegExpExecArray | null;
  while ((m = head.exec(src))) {
    const fields: Record<string, string> = {};
    let i = head.lastIndex;
    const field = /\s*(\w+)\s*=\s*/y;
    while (true) {
      field.lastIndex = i;
      const f = field.exec(src);
      if (!f) break;
      const [value, next] = readValue(src, field.lastIndex);
      fields[f[1].toLowerCase()] = value;
      i = next;
      const comma = /\s*,/y;
      comma.lastIndex = i;
      if (comma.exec(src)) i = comma.lastIndex;
    }
    head.lastIndex = i;
    entries.push({ type: m[1].toLowerCase(), key: m[2], fields });
  }
  return entries;
}

function clean(s = ''): string {
  return s
    .replace(/[{}]/g, '')
    .replace(/--/g, '–')
    .replace(/\\&/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

// Authors must be written "Last, First" in the .bib, with particles in the
// last name: "de Korte, Chris L.", "Groot Jebbink, Erik", "van der Hoek, Jan L.".
function parseAuthors(s = ''): Omit<Author, 'name'>[] {
  return s
    .split(/\s+and\s+/)
    .map((a) => clean(a))
    .filter(Boolean)
    .map((a) => {
      if (a.includes(',')) {
        const [last, first = ''] = a.split(',').map((x) => x.trim());
        return { first, last };
      }
      const parts = a.split(' ');
      return { first: parts.slice(0, -1).join(' '), last: parts[parts.length - 1] };
    });
}

// "Chris L." -> "C. L.", "Martin R.P." -> "M. R. P.", "Erik-Jan" -> "E.-J."
export function initials(first: string): string {
  return first
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      word
        .split('-')
        .map((part) =>
          part
            .split('.')
            .filter(Boolean)
            .map((p) => `${p[0].toUpperCase()}.`)
            .join(' '),
        )
        .filter(Boolean)
        .join('-'),
    )
    .join(' ');
}

const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const personKey = (last: string, first: string) => `${norm(last)}|${norm(first)[0] ?? ''}`;

let cache: Publication[] | undefined;

export function getPublications(): Publication[] {
  if (cache) return cache;
  const src = fs.readFileSync(BIB_PATH, 'utf-8');
  const entries = parseEntries(src).filter((e) => !/^(true|yes|1)$/i.test(e.fields.exclude ?? ''));

  // One spelling per person across all papers: their most frequent initials
  // (ties go to the more complete form).
  const counts = new Map<string, Map<string, number>>();
  for (const e of entries)
    for (const a of parseAuthors(e.fields.author)) {
      const k = personKey(a.last, a.first);
      const ini = initials(a.first);
      const c = counts.get(k) ?? new Map<string, number>();
      c.set(ini, (c.get(ini) ?? 0) + 1);
      counts.set(k, c);
    }
  const best = new Map<string, string>();
  for (const [k, c] of counts)
    best.set(k, [...c].sort((x, y) => y[1] - x[1] || y[0].length - x[0].length)[0][0]);
  const withName = (a: Omit<Author, 'name'>): Author => {
    const ini = best.get(personKey(a.last, a.first)) ?? '';
    return { ...a, name: ini ? `${ini} ${a.last}` : a.last };
  };

  cache = entries
    .map(({ type, key, fields: f }) => ({
      key,
      type,
      title: clean(f.title),
      authors: parseAuthors(f.author).map(withName),
      venue: clean(f.journal || f.booktitle || f.publisher || ''),
      year: Number(f.year) || 0,
      volume: f.volume,
      number: f.number,
      pages: f.pages ? clean(f.pages) : undefined,
      doi: f.doi,
      pdf: f.pdf,
      code: f.code,
      data: f.data,
      themes: (f.themes ?? '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    }))
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
  return cache;
}

export interface Member {
  names: string[];
  // Years in the team (inclusive). Missing = open-ended.
  from?: number;
  to?: number;
}

// Tolerance (years) around the membership period, to cover papers submitted
// shortly before joining or published shortly after leaving.
const TOLERANCE = 1;

// Returns a predicate telling whether an author was in the team when the paper
// appeared, matching on surname + first initial against names and aliases.
export function teamMatcher(members: Member[]): (a: Author, year: number) => boolean {
  const periods = new Map<string, { from: number; to: number }[]>();
  for (const m of members)
    for (const n of m.names) {
      const parts = n.trim().split(/\s+/);
      const k = personKey(parts.slice(1).join(' '), parts[0]);
      const list = periods.get(k) ?? [];
      list.push({ from: (m.from ?? -Infinity) - TOLERANCE, to: (m.to ?? Infinity) + TOLERANCE });
      periods.set(k, list);
    }
  return (a, year) => (periods.get(personKey(a.last, a.first)) ?? []).some((p) => year >= p.from && year <= p.to);
}

// "Journal, 72(4), 427–439 (2025)"
export function formatVenue(p: Publication): string {
  const vol = p.volume ? `${p.volume}${p.number ? `(${p.number})` : ''}` : '';
  return [vol, p.pages].filter(Boolean).join(', ');
}
