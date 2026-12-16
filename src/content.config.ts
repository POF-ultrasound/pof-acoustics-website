// Content model. Each collection maps to a folder in src/content/.
// See CONTRIBUTING.md for copy-paste templates.
import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';

const themes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/themes' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      // Source of a figure taken from a paper. Only reuse figures under an
      // open licence (e.g. CC BY 4.0) and always credit them.
      imageCredit: z.string().optional(),
      imageCreditUrl: z.url().optional(),
      order: z.number().default(100),
    }),
});

// What we are good at (methods, algorithms, software), as opposed to the
// research questions we study (themes). Shown on /expertise/ and the homepage.
const expertise = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/expertise' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Related software/datasets, by file name in src/content/tools/.
    tools: z.array(reference('tools')).default([]),
    // Short keywords shown as tags, e.g. [GPU, Python, MATLAB].
    keywords: z.array(z.string()).default([]),
    // Papers and code (our repos or external packages). `private: true` shows a lock.
    links: z.array(z.object({ label: z.string(), url: z.url(), private: z.boolean().default(false) })).default([]),
    order: z.number().default(100),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      themes: z.array(reference('themes')).default([]),
      funder: z.string().optional(),
      funderLogo: image().optional(),
      start: z.coerce.number().optional(),
      end: z.coerce.number().optional(),
      url: z.url().optional(),
      order: z.number().default(100),
    }),
});

const tools = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/tools' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      // software = maintained tool (e.g. PROTEUS); code = code accompanying a paper; dataset.
      kind: z.enum(['software', 'code', 'dataset']),
      summary: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      themes: z.array(reference('themes')).default([]),
      repo: z.url().optional(),
      docs: z.url().optional(),
      doi: z.string().optional(),
      license: z.string().optional(),
      citation: z.string().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(100),
    }),
});

const labTools = defineCollection({
  loader: file('./src/content/lab-tools.yaml'),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    url: z.url(),
    private: z.boolean().default(false),
  }),
});

const people = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/people' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      // Name variants as they appear in author lists, for bolding in Publications.
      aliases: z.array(z.string()).default([]),
      group: z.enum(['pi', 'postdoc', 'phd', 'support', 'student']),
      role: z.string(),
      topic: z.string().optional(),
      // Year they joined the team; their names are bolded in Publications from then on.
      since: z.number().optional(),
      photo: image().optional(),
      // Where to crop the square photo: 'top' (default, suits headshots), 'attention' (auto),
      // 'top', 'center', 'bottom', 'left', 'right', 'right top', ...
      photoPosition: z.string().default('top'),
      email: z.email().optional(),
      orcid: z.string().optional(),
      scholar: z.url().optional(),
      github: z.string().optional(),
      linkedin: z.url().optional(),
      website: z.url().optional(),
      order: z.number().default(100),
    }),
});

// Alumni: all in one file, one line per person (src/content/alumni.yaml).
const alumni = defineCollection({
  loader: file('./src/content/alumni.yaml'),
  schema: z.object({
    name: z.string(),
    phd: z.number(),
    // Years in the team, for bolding in Publications. Default: phd - 4 to phd.
    from: z.number().optional(),
    to: z.number().optional(),
    aliases: z.array(z.string()).default([]),
    topic: z.string().optional(),
  }),
});

// Completed PhD theses. Ongoing theses are generated from current PhD
// candidates in src/content/people/ (their `topic` is the working title).
const theses = defineCollection({
  loader: file('./src/content/theses.yaml'),
  schema: ({ image }) =>
    z.object({
      author: z.string(),
      title: z.string(),
      year: z.number(),
      // Link to the online manuscript (DOI, UT repository, ...).
      url: z.url().optional(),
      // Awarding university, when not the University of Twente.
      institution: z.string().optional(),
      // Optional scan of the real cover; otherwise a typographic cover is drawn.
      cover: image().optional(),
    }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Date of the event (defense, conference, publication). The list is sorted by it.
      date: z.coerce.date(),
      // Optional: when the post was written or last edited, shown as a small note.
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      link: z.url().optional(),
      linkLabel: z.string().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const positions = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/positions' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    link: z.url().optional(),
    expires: z.coerce.date(),
  }),
});

const teaching = defineCollection({
  loader: file('./src/content/teaching.yaml'),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    url: z.url().optional(),
  }),
});

const events = defineCollection({
  loader: file('./src/content/events.yaml'),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    url: z.url().optional(),
  }),
});

export const collections = { themes, expertise, theses, projects, tools, labTools, people, alumni, news, positions, teaching, events };
