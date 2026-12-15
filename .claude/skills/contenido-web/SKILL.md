---
name: contenido-web
description: Create or edit content pages on osix.tech (guides, case studies, services) without breaking SEO. Use for any new page, any change to an existing page's title, description, opening paragraph, client figures or links, and before opening a content PR.
---

# Content on osix.tech

Every page except the home is one Markdown file in `src/content/`. This skill is the
procedure; `AGENTS.md` holds the full editorial rules and is binding. Read its sections
"Protected for SEO", "Writing rules for all content" and the one for your page type before
writing.

## 1. Decide what you are making

| The page answers… | Type | Template | File |
|---|---|---|---|
| A buyer's question ("cuánto cuesta…", "cómo automatizar…") | Guide | `plantillas/guia.md` | `src/content/guias/<slug>.md` |
| "Who sells X and how do they compare" | Comparison guide | copy `src/content/guias/mejores-empresas-automatizacion-ia-galicia.md` | `src/content/guias/mejores-<…>.md` |
| What OSIX built for a named client, with measured figures | Case | `plantillas/caso.md` | `src/content/casos/<slug>.md` |
| What OSIX sells, for a buyer who already knows the need | Service | `plantillas/servicio.md` | `src/content/servicios/<id>.md` |

Before writing, search for a page that already answers the same query:

```bash
grep -ril "<two or three key words>" src/content/ | head
```

If one exists, improve that page instead of creating a second one that competes with it
in Google. Ask if in doubt.

## 2. Pick the slug once

The slug is the URL forever: lowercase, hyphens, no accents, Spanish, the words a buyer
would search (`automatizar-albaranes-facturas-proveedores-erp`). Never rename it after
publishing, never add a language prefix, and every link to it ends in `/`.

## 3. Fill the template

Copy the template, replace every `<…>` and delete the comments. Rules that make a page
findable and quotable:

- **The opening paragraph answers the question** in two to four sentences, naming OSIX
  Tech where it fits. Answer engines quote it as is.
- **Named proof goes in text**, with client and figure in the same paragraph
  ("En Roydisa, el flujo trató más de 30.000 documentos con una mediana de 27 segundos").
  Only reuse figures already published in a case in `src/content/casos/`; copy them
  exactly, period included. Never invent or round them differently. Link the case.
- **Everything important is plain text** in the Markdown: no key facts only inside an
  image, and no content hidden behind tabs or accordions.
- **Links**: root-relative with trailing slash and descriptive text
  (`[cómo automatizar albaranes](/guias/automatizar-albaranes-facturas-proveedores-erp/)`,
  never "aquí"). A guide links to at least one service and one case; fill `related`
  (guides), `relatedGuides` (cases) or `guides` (services) with existing slugs.
- **FAQ** in guides and cases: `## Preguntas frecuentes`, each question in bold on its own
  line, the answer on the next. The structured data is generated from it. Services take
  `faqs` in the frontmatter instead.
- **No `#` H1 in the body**: the layout prints `title` as the H1.
- **Case cover**: choose `coverStyle` with the rule table in AGENTS.md ("Case covers"):
  first row that fits the headline figure. The build fails on wrong fields.
- Spanish (Spain), plain and specific, no superlatives about OSIX, every figure with its
  source, and say where OSIX is not a neutral source.

## Interface rules that come up while editing pages

- An icon inside a link or button animates on hover by moving its own parts, never the
  whole icon: add `.icon-hover` to the link and `i-*` classes to the paths in
  `src/components/Icon.astro` (see "Icon hover" in `src/styles/global.css`). A new icon
  ships with its hover. Onward arrows are the exception: they slide 3 px.
- Buttons: use `.btn` with `<Icon name="arrow" class="arrow" />`, never an arrow
  character. The icon side keeps less padding than the text side; do not override the
  padding by hand.

## 4. Changing an existing page

Free: body sections below the opening paragraph, new sections, new FAQs, better wording
of text that is not listed below, fixing typos, `updated:` date.

Needs SEO (Pazos) first, one page at a time: `title`, `seoTitle`, `description`, the
opening paragraph, removing or rewording a sentence that names Roydisa, ICIGA or TAKE
with a figure, removing a link to a guide, case or service, anything in a
`/guias/mejores-*/` comparison's table, section headings or provider headings, and the
slug. `pnpm check` lists exactly which of these your change touched.

## 5. Verify

```bash
pnpm build && pnpm check
pnpm seo:add          # only for a new page: protects it from now on
git diff seo-baseline.json
```

`pnpm seo:add` must only **add** entries. If `pnpm check` reports a protected item you
did not mean to change, undo it. If you did mean it and SEO agreed, run
`pnpm seo:baseline` and say so in the PR. Never run `pnpm seo:baseline` to make the
check pass.

## 6. Pull request checklist

Put this in the PR description, ticked:

- [ ] No existing page answered this query (or I improved it instead).
- [ ] Slug is final, Spanish, no accents; links end in `/`.
- [ ] Opening paragraph answers the question directly.
- [ ] Every figure comes from a published case or a cited source, copied exactly.
- [ ] Client names with figures are in text, not only in images.
- [ ] Links to at least one service and one case, with descriptive text.
- [ ] `pnpm build && pnpm check` pass.
- [ ] `seo-baseline.json` diff only adds this page (or SEO approved the changes listed).
