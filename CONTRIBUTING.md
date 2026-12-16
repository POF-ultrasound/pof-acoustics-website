# Contributing

All content is plain Markdown or YAML in `src/content/`. You do not need to touch any code.

**Workflow:** edit or add a file on a branch, either on GitHub ("Add file" / ✏️) or locally, then open a pull request. A bot posts a **preview link** on the PR. Check it, then ask one reviewer. Once it is merged into `main`, the site updates automatically.

Copy a template below, fill it in, and delete the optional lines you don't need.

---

## News post

`src/content/news/<year>/<yyyy-mm-dd>-<short-slug>.md` (use the date of the event)

```markdown
---
title: New paper on microbubble shell buckling in JFM
date: 2026-11-03                   # date of the event; news is listed by this date
updated: 2026-10-20                # optional: when written/edited, shown as a small "Updated on" note
tags: [paper]                      # e.g. paper, conference, defense, award, team, position
link: https://doi.org/10.xxxx/xxxx # optional: one outbound link
linkLabel: Read the paper          # optional, defaults to "Read more"
---

One to three sentences. Keep it brief, and point to the link for details.
```

## Person

`src/content/people/<firstname-lastname>.yaml`

```yaml
name: Jane Doe
group: phd            # pi | postdoc | phd | support | student
role: PhD candidate
topic: One-line research topic       # optional
photo: ../../assets/people/jane-doe.jpg   # optional; without it an initials avatar is shown
photoPosition: top    # optional crop: top (default) | center | attention | ...
# All of the following are optional. Add them only if the person agrees.
email: j.doe@utwente.nl
orcid: 0000-0000-0000-0000
scholar: https://scholar.google.com/citations?user=XXXX
github: janedoe
linkedin: https://www.linkedin.com/in/janedoe
website: https://example.org
aliases: [J. Doe]     # optional: name variants used in author lists (for bold names)
```

- **Photo:** any reasonably sized JPG or PNG in `src/assets/people/`. The site crops it to a square and resizes it.
- **Leaving:** delete their file here (and their photo) and add one line to `src/content/alumni.yaml` (template at the top of that file).

## Publication

Add the BibTeX entry to `src/content/publications.bib`. You can get it with `curl -LH "Accept: application/x-bibtex" https://doi.org/<DOI>`, or from the journal site. Then add:

```bibtex
  themes = {microbubble-dynamics, cavitation},   % ids of files in src/content/themes/
  code = {https://github.com/...},               % optional
  data = {https://doi.org/...},                  % optional
  pdf = {https://...},                           % optional, open-access version
```

**Which papers to list:**
- At least one **current team member** is an author. Alumni papers count when a current member is a co-author.
- The paper is on one of our **current research themes**. Papers where a PI is only a collaborator on an unrelated topic are not listed.

**Author names:** write them as `Last, First`, with particles in the last name: `de Korte, Chris L.`, `Groot Jebbink, Erik`, `van der Hoek, Jan L.`. Crossref sometimes returns `Korte, Chris L. de` or `Jebbink, Erik Groot`; fix those by hand. The site shows initials and surname (`C. L. de Korte`), spelled the same way in every paper.

- **Fixing an entry:** edit the fields directly.
- **Hiding an entry:** add `exclude = {true}` and a `% Excluded: <reason>` comment line above it. This keeps it in the file but hides it from the site.
- **Bold names:** an author is bold when they were in the team when the paper appeared, give or take one year. Current members count from `since` in their person file (or always, if not set); alumni from `from` to `to` in `alumni.yaml` (default: their PhD year minus 4, to their PhD year). If a name is not bolded, add the variant to that person's `aliases`.

## Software, paper code or dataset

`src/content/tools/<slug>.md`. Add a tool only once it has a tagged release.

```markdown
---
name: ToolName
kind: code            # software (maintained tool) | code (accompanies a paper) | dataset
summary: One sentence.
themes: [ultrasound-super-resolution]
repo: https://github.com/POF-ultrasound/toolname
docs: https://...      # optional
doi: 10.5281/zenodo.xxxxxxx   # optional
license: MIT           # optional
image: ../../assets/tools/toolname.png   # optional figure
imageAlt: Short description of the figure
featured: false        # true = shown on the homepage
citation: |
  A. Author, B. Author, "Title," Journal, 2026.
---

Two or three short paragraphs at most. Full documentation belongs in the tool's own repo or docs.
```

**Lab tools** (internal repos used in the lab, not released as public software; shown as small cards, with a lock when `private: true`): add an entry to `src/content/lab-tools.yaml`. Public software belongs in `src/content/tools/` only when it accompanies a published paper or is maintained by the team.

## Open position

`src/content/positions/<slug>.md`. It disappears from the site automatically after `expires`.

```markdown
---
title: PhD position in ultrasound super-resolution
summary: One or two sentences.
link: https://utwente.nl/en/organisation/careers/...   # optional: full vacancy
expires: 2026-12-31
---

Optional short paragraph.
```

## PhD thesis

Add an entry to `src/content/theses.yaml` when someone defends (the template is at the top of the file), and put the front cover image in `src/assets/theses/`; it appears in the covers mosaic on `/theses/`. Current PhD candidates appear there automatically as "in progress", using the `topic` from their person file. Also move them from `src/content/people/` to `src/content/alumni.yaml` with `phd: <year>`; the People page then links their name to the thesis.

## Expertise

`src/content/expertise/<slug>.md`: what the team is good at (methods, algorithms, software), as opposed to the research themes below.

```markdown
---
title: Imaging & signal-processing algorithms
summary: One or two sentences.
tools: [proteus]          # optional: related files in src/content/tools/
links:                    # optional: papers, other code (our repos, external packages)
  - label: j-Wave (UCL)
    url: https://github.com/ucl-bug/jwave
  - label: j-Wave-US
    url: https://github.com/POF-ultrasound/jwaveus
    private: true          # shows a lock instead of the ↗ arrow
keywords: [Beamforming, Super-resolution]   # optional tags
order: 2
---
```

## Research theme / project

- **Themes:** `src/content/themes/<id>.md` (`title`, `summary`, `order`, optional `image`). The Research page only shows the title, summary and figure. A figure taken from a paper must be openly licensed (e.g. CC BY 4.0; not the IEEE/Elsevier publisher version unless open access) and credited with `imageCredit` and `imageCreditUrl`. Without an image, a placeholder is shown.
- **Projects:** `src/content/projects/<slug>.md` (`title`, `summary`, `themes`, `funder`, optional `funderLogo`, `start`, `end`, `url`).

## Teaching & recurring events

`src/content/teaching.yaml` and `src/content/events.yaml`. Each entry needs `id`, `title`, and optionally `description` and `url`. List long-lived items only: one-off events go in News.

---

## Changing the look

All colours, fonts and spacing live in `src/styles/theme.css`. Site title, email, address, the palette and the background illustration (`palette`, `background`) live in `src/site.config.ts`.

## Running locally (optional)

Requires Node 24 (or ≥ 22.23.4).

```bash
npm install
npm run dev     # http://localhost:4321
```
