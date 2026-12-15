# CLAUDE.md

Read [AGENTS.md](AGENTS.md) first: it is the source of truth for how content is added,
the editorial rules for case studies, and the design and performance rules.

Summary for orientation:

- Astro 7 static site, Spanish only, deployed on Vercel (`master` is production).
- Every page except the home is one Markdown file in `src/content/`, validated by
  `src/content.config.ts`. Sitemap, `llms.txt`, Markdown twins, indexes and JSON-LD are
  generated — never edit them by hand.
- Reading pages ship no client JavaScript. The home's 3D logo (`src/scripts/logo3d.ts`)
  loads on the visitor's first interaction.
- URLs, H1s, first paragraphs, named client proof, structured data and content links are
  protected for SEO (AGENTS.md, "Protected for SEO"); `pnpm check` fails if they change.
  The design around them is free.
- Verify with `pnpm build && pnpm check` before opening a PR.

## Skills (load them before working)

- **`codigo-web`** (`.claude/skills/codigo-web/SKILL.md`): load it before changing or
  adding anything to the site's code or design: components, layouts, CSS, animation,
  icons, menus, generated images and case covers (including a new `coverStyle` type).
  It has the rules learned on this repo and the reason for each.
- **`contenido-web`** (`.claude/skills/contenido-web/SKILL.md`): load it before creating
  or editing a content page (guide, case, service) or its title, opening paragraph,
  client figures or links.

A change that touches both (a new case with its cover, say) loads both.
