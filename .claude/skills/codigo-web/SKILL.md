---
name: codigo-web
description: Change the code or design of osix.tech (components, styles, animation, layout, generated images such as case covers) without breaking SEO, the no-JavaScript rule or legibility. Use before editing any .astro, .css or script under src/ or scripts/, before adding a case cover style, and before opening a design PR (in Spanish: portada, estilo, animación, diseño, menú, icono, CSS, componente). For new content pages use contenido-web.
---

# Changing the code of osix.tech

This skill covers editing components, CSS, animation, layout, and generated images on the osix.tech Astro 7 static site (Spanish content, deployed on Vercel). `AGENTS.md` is binding and overrides this skill whenever rules overlap, so check it for the base design rules. Use `contenido-web` when creating new content pages or editing SEO copy.

## 1. Before you start

- Read three sections of `AGENTS.md` before changing any file: "Protected for SEO", "Images are generated, not drawn" (including its "Case covers" subsection), and "Design and code rules". Why: `AGENTS.md` holds the binding base rules for the repository and wins over this skill on any conflict.
- Leave every SEO-protected element unchanged: URLs, H1 headings, `<title>`, meta descriptions, first paragraphs, named client proof sentences, content links, and structured data. Why: `pnpm check` runs `scripts/check-seo.mjs` against `seo-baseline.json` and fails the build if any of them changes. Colour, typography, spacing, decoration, animation, and layout around those elements are free to change.
- Reuse the dev server that is already running. Check it with `astro dev status` (usually at `http://localhost:4321`) and avoid starting a second one. Never kill a dev server you did not start, and never kill processes by name pattern.
- Put temporary screenshots in a scratch folder outside the repository, and delete any temporary test pages you create under `src/pages/` before finishing. Why: Astro builds and publishes every page left under `src/pages/`, and screenshots saved to the repository root end up in the git diff.

## 2. SEO and text

- Keep all text as text in the HTML. Never place text solely inside an image, a `<canvas>`, or a CSS pseudo-element. Why: search crawlers and answer engines read and quote the HTML directly, so text painted only in images, canvases, or pseudo-elements is missing from the document.
- Use `<span>` or `<div>` inside decorative components placed before the main body, such as covers and heroes, and never put a bare `<p>` there. Why: `scripts/check-seo.mjs` reads the first paragraph of a guide from the first bare `<p>` after `doc-body`, and reads the first paragraph of a case from `<p class="doc-subtitle">`. A stray `<p>` above the body shifts what the check reads and breaks the protected first paragraph.
- Fold long lists in HTML while leaving every link in the DOM. The services lists on the home and in the footer show a few entries and reveal five more at a time with "Ver 5 más" using nested `<details data-more>` elements, each batch placed inside the one before it. Why: Google, answer engines, and browser find-in-page still read every link inside folded `<details>` elements. When the button disappears after opening, the script in `BaseLayout` moves keyboard focus to the first new link on keyboard clicks only, so focus is never lost.

## 3. Motion on pages without JavaScript

- Animate reading pages with CSS only. Guides, cases, legal pages, and `/nosotros/` ship zero client JavaScript, and `scripts/check-dist.mjs` fails the build if any script is emitted for them.
- Write the finished state as the normal CSS rule, then add only a `from` keyframe inside `@media (prefers-reduced-motion: no-preference)`. Attach it with `animation: ... both` and pass per-element delays through an inline `--d` custom property. Why: when reduced motion is enabled, or if CSS animations do not run, the page still renders the finished frame.
- Keep figures and text visible from the first frame, and animate only the drawing around them. Do not build counting-up number animations on reading pages or covers. Why: counting-up numbers require client JavaScript or move text into a CSS pseudo-element, breaking either the no-JS rule or the HTML-text rule.
- Animate only `transform` and `opacity`. Avoid `stroke-dashoffset` tricks; use rotation for gauges and clock hands, `scaleX` from the origin for lines and bars, or `opacity`.
- Give elements that move together the same duration, easing curve, and delay so they read as one movement. Why: mismatched timings split a transition apart. On the team card, a previous bug happened because the panel waited 260 ms and ran on a different duration than the strip, so it lagged behind.
- Ease a looping band to a stop on hover by changing `playbackRate` (on pages where client JavaScript is allowed), and do not pause it. Why: pausing freezes the animation mid-frame and restarting causes a jump, while adjusting `playbackRate` preserves the position. Keep a CSS hover rule so the band still stops when the script is absent.

## 4. Pages that do ship JavaScript

The home and the tools under `/herramientas/` may run scripts. These rules come from the calculator (`que-automatizar-primero.astro`).

- Never put what a visitor typed into `innerHTML` raw. Pass it through the page's `escapeHtml()`, or set `textContent`, and wrap anything placed in a link in `encodeURIComponent`. Why: the calculator turns task names into the result, the printed sheet and a `mailto:` link, so unescaped input would run as markup.
- Load third-party scripts (reCAPTCHA, EmailJS) on the visitor's first focus of the form, never on page load. Keep the honeypot field, and fall back to a `mailto:` link when the keys are missing or sending fails. Why: the page stays light for everyone who only calculates, and the visitor can still send the result.
- Rolling digits are allowed on these pages only if the real value is also in the DOM as plain text (a `.sr-only` line), and without motion the digits just sit at their value.
- Keep one source for every sentence the result shows. The screen, the printed sheet and the email read the same `COPY` strings and one rounding function, so the three never disagree.
- Swap a poster for a live canvas (the home's 3D mark) by fading the canvas in over the poster and hiding the poster only afterwards, with `visibility` delayed in the transition. Why: hiding the poster at once while the canvas faded in from transparent made the mark blink to grey. The poster floats with CSS in step with the live float (`translate` of 2.145 % of its height, period 4.189 s, one sine-shaped curve per quarter), and `mountLogo` receives the poster animation's `currentTime` as `elapsed`, so the canvas carries on mid-float; the spin, which a 2D poster cannot do, starts from still and eases up over 1 s. Why: a still poster under a floating canvas drifted 10 px apart (doubled outline, an 8 px jump when the poster left), and holding the live mark still to avoid that left the logo frozen for the first half second. The poster uses `decoding="sync"` so it is in the first painted frame. On desktop start the live mark at the first idle moment after `load`; an extra 1.5 s wait left the still poster on screen long enough to look like a frozen animation.
- State that decides the first frame goes in an inline script, never in the bundled module. The hero's `is-scrolly` class is added by an `is:inline` script at the top of the `<section>`. Why: module scripts run after the first paint, so every load showed the title for a few frames before the mark. On reload the same script returns to the top with `scrollTo({ top: 0, behavior: 'instant' })` before the first paint and again on `load`. Why: Chrome restores the old position before any script runs, `scroll-behavior: smooth` would glide up through the title, and switching `scrollRestoration` back to `auto` on `load` reapplies the restore. It goes back to `auto` on `pagehide` so Back still returns to where the visitor was.
- A staged "calculating" state is a mock: compute first, then show the steps. Hand scrolling back as soon as the visitor scrolls, touches or presses a key.

## 5. Generated images and case covers

- Select every case cover style from the rule table in the "Case covers" subsection of `AGENTS.md`. Take the headline figure (from the title, or the first entry in `metrics` if the title has none), go down the table, pick the first row that fits, and set `coverStyle` in the frontmatter. Never invent a style without adding all five parts: its row in the `AGENTS.md` table, its branch in the `coverStyle` union in `src/content.config.ts`, a renderer in `scripts/cover-png.mjs`, the markup in `src/components/cover/CaseCover.astro`, and styles in `src/styles/cover.css`.
- Maintain one shared model and geometry in `src/lib/cover.mjs` for both renderers. The satori PNG (used on cards and social previews) is the final frame of the HTML animation on the case page. Geometry is defined in pixels on a 1600 × 900 canvas, and the HTML divides those same numbers by 16 to use them as `cqw` (container query width units), so both outputs match at any width. Whenever you change one renderer, update the other to match.
- Keep cover text at 30 px minimum on the 1600 × 900 canvas: headline labels at 44 px, other labels at 38 px, uppercase tags at 30 px, and secondary values at 64 px. Why: the PNG appears on cards about 380 px wide, where 22 px source text shrank to around 5 px and became unreadable. Keep notes, status lines, and chart footnotes off the image; put them in the page text or in `<figcaption>`.
- Put cover validation in the content schema with `superRefine`, and keep validation out of the renderer. The schema checks that `metric` points at an existing entry of `metrics`, that an `icons` cover has one icon per metric, and that the figure of a `slope` or `bars` cover exists with the right number of points. Why: invalid frontmatter fails the build with an error message before any broken cover can be drawn.
- Bump `VERSION` in `scripts/figures.mjs` after editing renderer code. Why: `scripts/figures.mjs` skips images whose data hash did not change, and that hash covers the frontmatter, not the renderer source. If you forget to bump `VERSION`, nothing is redrawn.
- Follow satori's limits when editing `scripts/cover-png.mjs`: put all text inside HTML `div` elements (SVG `<text>` is not supported), inline SVG with `circle`, `path`, `line`, `rect`, `g` and `transform` renders fine, and load every font weight you use in the `fonts` array so satori does not fall back silently.
- Append a cache-busting hash stamp to generated image URLs in dev. In dev mode, generated images are served at unhashed URLs with a one-year cache header, so a redrawn file keeps showing the old image. `coverOf()` in `src/lib/content.ts` appends the `.hash` stamp in dev; do the same for any new generated image. Production builds already hash output filenames.

## 6. Legibility and optical alignment

- Keep page text at 11 px (`0.6875rem`) or more, and use that floor only for short uppercase labels. Text a visitor has to read, such as figure labels under a card, goes no smaller than 13 px (`0.8125rem`). Why: visitors reported text they could barely read, and the last audit still found 10 px labels on the home.
- Let long unbroken strings wrap. `.prose` sets `overflow-wrap: break-word` because bare URLs in source lists pushed three guides 50–130 px sideways on a 390 px phone. Give any new text container outside `.prose` that can hold URLs or codes the same rule.
- Avoid `mix-blend-mode: difference` for text over photos. Why: over mid-grey areas of a photo, difference blending turns into grey on grey. Put white text over a black gradient rising from the bottom, or black text on white on mobile.
- Give clip boxes for rising text enough room for descenders (`p`, `y`) and tight tracking. Add padding to the clip box and apply the same value as a negative margin outside it so the layout does not shift. Set the starting offset wholly inside that padding (the hero uses `135%`).
- Position underlines below descenders by extending the inline box with padding; leave `line-height` unchanged.
- Align icons optically. `Icon.astro` draws each icon in a box that matches the glyph itself. Buttons with a trailing icon use `--pad-icon` (less) on the icon side and `--pad-x` on the text side so padding centres what the eye sees. Draw symbols such as a plus sign as vector shapes; typed characters sit off centre. Nudge glyphs whose visual centre sits off their box (the chat bubble's tail pulls it down and left).
- Animate icons in links and buttons on hover by moving their internal parts with `.icon-hover` and `i-*` classes, keeping the outer icon box fixed. Onward arrows slide 3 px. Check `AGENTS.md` for the full rules.
- Make sure menus fit the screen. The services menu shows only titles in two columns because including taglines sent the 22 services past the bottom of the viewport. On narrow desktops, place the menu so it does not cross the right edge.

## 7. CSS and code

- Avoid building modifier classes from data (`cc-${type}`) when element classes share the same prefix. Why: the cover's `cc-graph` modifier collided with the inner `cc-graph` SVG class and shrank three covers. Put style variants in a data attribute such as `data-style={type}`.
- List every transition property explicitly, and never write `transition: all`. Follow the visual constraints in `AGENTS.md`: no shadows, no scaling on hover, and black, white, and greys only.

## 8. Verify

- Run `pnpm build && pnpm check` before saying a task is done, and report the real output. This checks TypeScript types, enforces the no-JS rule via `scripts/check-dist.mjs`, and checks HTML against `seo-baseline.json` via `scripts/check-seo.mjs`.
- Inspect the rendered site in a browser with Playwright at every size and state visitors see: the case page, the home page, the three-column cards in `/casos/` (about 380 px wide), desktop and mobile viewports, reduced motion enabled, and at least one frame mid-animation. Test at device scale factor `2` as well as `1`. Why: a high-DPI screen requests a larger image from `srcset` than a 1× browser does, so a stale or broken variant can show only on the user's screen.
- After a change to shared CSS or a layout, load every built page (`pnpm preview`) at 1440 px and 390 px and check four things on each: no console errors, no broken images, no horizontal overflow (`scrollWidth` equal to `clientWidth`), and no text under 11 px. Why: shared rules break pages nobody opened; the overflow above showed up on three guides out of 104. Locally `/_vercel/insights` and `/_vercel/speed-insights` return 404; they exist only on Vercel, so ignore them.
- Measure bounding boxes and computed styles whenever something looks off, before guessing at a CSS fix.
- Check what the server returns when the user reports that a change is missing: fetch the exact image or asset URL before blaming their cache, and fix the underlying cause.
