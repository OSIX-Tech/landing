// Content schemas. Every public page except the home is one Markdown file in
// src/content/<collection>/. The build fails with a precise message when a file
// breaks these rules — see AGENTS.md for how to add each kind of page.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { COVER_ICONS } from './lib/cover.mjs';

/** Sidebar groups on /guias/. Order here is the order on the page. */
export const GUIDE_SECTIONS = {
  'primeros-pasos': 'Primeros pasos con IA',
  'costes-y-resultados': 'Costes, plazos y resultados',
  'elegir-proveedor': 'Elegir proveedor',
  'automatizar-procesos': 'Automatizar procesos',
  sectores: 'Por sector',
  'software-y-contratos': 'Software, datos y contratos',
} as const;

const sectionIds = Object.keys(GUIDE_SECTIONS) as [keyof typeof GUIDE_SECTIONS, ...(keyof typeof GUIDE_SECTIONS)[]];

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Usa el formato AAAA-MM-DD, por ejemplo "2026-10-01".');

const faq = z.object({
  question: z.string().min(5),
  answer: z.string().min(10),
});

const metric = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
  note: z.string().optional(),
});

/** A chart rendered by scripts/figures.mjs from these numbers, referenced in the body as
 *  ![alt](../../assets/figures/<collection>/<slug>/<id>.png). */
const figure = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, 'El id de la figura es el nombre del fichero: minúsculas, números y guiones.'),
  type: z.literal('bars'),
  title: z.string().min(5),
  subtitle: z.string().optional(),
  /** Appended to every value, e.g. "usuarios". */
  unit: z.string().optional(),
  /** Small print under the chart. Defaults to "Cifras de producción medidas por OSIX". */
  note: z.string().optional(),
  items: z
    .array(
      z.object({
        label: z.string().min(1),
        value: z.number(),
        /** How the value is printed when the default es-ES formatting is not right, e.g. "5,75". */
        display: z.string().optional(),
      }),
    )
    .min(2)
    .max(8),
});

/** How the case cover draws its headline figure. Which type to use is an editorial rule
 *  (AGENTS.md, "Case covers"); src/lib/cover.mjs and the two renderers do the rest. */
const coverIcon = z.enum(Object.keys(COVER_ICONS) as [string, ...string[]]);
/** Position of the headline figure in `metrics`, counting from 1. Defaults to the first. */
const headlineMetric = z.number().int().min(1).max(4).optional();
const coverStyle = z.discriminatedUnion('type', [
  z.object({ type: z.literal('before-after'), metric: headlineMetric, before: z.object({ value: z.string().min(1), label: z.string().min(1) }) }),
  z.object({
    type: z.literal('flow'),
    metric: headlineMetric,
    steps: z.array(z.object({ label: z.string().min(1).max(14), icon: coverIcon })).min(2).max(4),
  }),
  z.object({ type: z.literal('stopwatch'), metric: headlineMetric, seconds: z.number().positive(), scale: z.number().positive().default(60) }),
  z.object({
    type: z.literal('calendar'),
    metric: headlineMetric,
    /** Days between events now, e.g. 15. */
    every: z.number().int().positive(),
    /** Days between events before, when the figure is a change. */
    before: z.number().int().positive().optional(),
    period: z.number().int().positive().default(90),
    periodLabel: z.string().default('Un trimestre · 90 días'),
  }),
  z.object({ type: z.literal('graph'), metric: headlineMetric }),
  z.object({ type: z.literal('gauge'), metric: headlineMetric, percent: z.number().min(0).max(100) }),
  z.object({ type: z.literal('people'), metric: headlineMetric, percent: z.number().min(0).max(100) }),
  z.object({
    type: z.literal('mosaic'),
    metric: headlineMetric,
    percent: z.number().min(0).max(100),
    /** Legend: what the lit squares are and what the rest are. */
    part: z.string().min(1),
    remainder: z.string().min(1),
  }),
  z.object({ type: z.literal('slope'), metric: headlineMetric, figure: z.string() }),
  z.object({ type: z.literal('bars'), metric: headlineMetric, figure: z.string() }),
  z.object({ type: z.literal('board') }),
  z.object({ type: z.literal('icons'), icons: z.array(coverIcon).min(1).max(4) }),
  z.object({ type: z.literal('counters') }),
]);

const guias = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guias' }),
  schema: ({ image }) =>
    z.object({
      /** The page's H1. */
      title: z.string().min(10),
      /** <title> tag. Defaults to "<title> | OSIX Tech". */
      seoTitle: z.string().max(160).optional(),
      /** Meta description and the summary AI answers quote. */
      description: z.string().min(70).max(320),
      /** One line under the H1. */
      subtitle: z.string().optional(),
      /** Card title when the H1 is too long for a card. */
      shortTitle: z.string().optional(),
      /** One line on cards and in llms.txt. */
      summary: z.string().min(10),
      /** Short tag shown on the card and in the generated cover, e.g. "Agentes de IA". */
      category: z.string().min(2).max(40),
      section: z.enum(sectionIds),
      published: isoDate,
      updated: isoDate.optional(),
      author: reference('equipo').optional(),
      related: z.array(z.string()).default([]),
      /** Only when the body has no "## Preguntas frecuentes" section; rendered visibly. */
      faqs: z.array(faq).optional(),
      /** Own social-preview image (16:9). Without it the build generates one; guides show no cover on the page. */
      cover: image().optional(),
      /** Charts rendered by scripts/figures.mjs, referenced from the body the same way cases do. */
      figures: z.array(figure).default([]),
      draft: z.boolean().default(false),
    }),
});

const casos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/casos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(10),
      seoTitle: z.string().max(160).optional(),
      description: z.string().min(70).max(320),
      /** One paragraph under the H1: what the client does and what OSIX built. */
      lead: z.string().min(40),
      category: z.string().min(2),
      services: z
        .array(
          z.enum([
            'desarrollo-a-medida',
            'consultoria-transformacion',
            'innovacion-subvencionada',
            'automatizacion-facturas-albaranes',
            'automatizacion-correo-crm',
            'automatizacion-ofertas-presupuestos',
          ]),
        )
        .min(1),
      /** Position on /casos/ and the home (lower first). */
      order: z.number().int(),
      /** One line, e.g. "En producción desde el 12 de marzo de 2026." Printed on the cover. */
      status: z.string().min(10),
      published: isoDate,
      updated: isoDate.optional(),
      /** The headline figures, drawn on the cover. Only audited figures — see AGENTS.md. */
      metrics: z.array(metric).min(1).max(4),
      /** One or two sentences under the cover explaining the headline figures. */
      metricsNote: z.string().optional(),
      /** Own cover instead of the generated one. */
      cover: image().optional(),
      /** How the cover draws the headline figure. Without it: the counters cover. */
      coverStyle: coverStyle.optional(),
      figures: z.array(figure).default([]),
      relatedGuides: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    })
    .superRefine((d, ctx) => {
      const s = d.coverStyle;
      if (!s) return;
      const fail = (message: string) => ctx.addIssue({ code: 'custom', path: ['coverStyle'], message });
      if ('metric' in s && s.metric && s.metric > d.metrics.length) fail(`"metric: ${s.metric}" no existe: metrics tiene ${d.metrics.length} cifras.`);
      if (s.type === 'icons' && s.icons.length !== d.metrics.length) fail(`"icons" necesita un icono por cifra de metrics (${d.metrics.length}).`);
      if (s.type === 'slope' || s.type === 'bars') {
        const f = d.figures.find((x) => x.id === s.figure);
        if (!f) fail(`La figura "${s.figure}" no está definida en "figures".`);
        else if (s.type === 'slope' && f.items.length !== 2) fail(`"slope" necesita una figura de exactamente dos puntos; "${s.figure}" tiene ${f.items.length}.`);
        else if (s.type === 'bars' && f.items.length > 5) fail(`"bars" dibuja como mucho cinco barras; "${s.figure}" tiene ${f.items.length}.`);
      }
    }),
});

const servicios = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/servicios' }),
  schema: z.object({
    title: z.string(),
    /** One word for the home and menus, e.g. "Desarrollo". Falls back to `title`. */
    shortTitle: z.string().max(24).optional(),
    tagline: z.string(),
    /** Two or three sentences for the home. Falls back to `description`. */
    summary: z.string().min(80).max(400).optional(),
    description: z.string().min(70),
    seoTitle: z.string().max(160).optional(),
    order: z.number().int(),
    icon: z.enum(['code', 'compass', 'lightbulb', 'file', 'mail', 'scan', 'calculator', 'chat']),
    /** schema.org serviceType, in English. */
    serviceType: z.string(),
    updated: isoDate,
    problem: z.object({ title: z.string(), body: z.string() }),
    solution: z.object({ title: z.string(), body: z.string() }),
    highlightsTitle: z.string(),
    highlights: z.array(z.string()).min(2),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).max(4),
    testimonial: z.object({ quote: z.string(), author: z.string(), role: z.string() }).optional(),
    faqs: z.array(faq).min(1),
    guides: z.array(z.string()).default([]),
  }),
});

const equipo = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/equipo' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      /** "Se ocupa de": one short line for the team panel on the home. Left out for
       *  Dirección and Desarrollo, whose role already says it. */
      focus: z.string().optional(),
      /** Team the member belongs to, shown in the same panel. */
      area: z.enum(['Dirección', 'Desarrollo', 'Comercial']),
      order: z.number().int(),
      /** Optional while a new member has no portrait yet: pages show their initials instead. */
      photo: image().optional(),
      linkedin: z.url().optional(),
      github: z.url().optional(),
    }),
});

/** Standalone text pages: legal texts and the company page intro. */
const paginas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/paginas' }),
  schema: z.object({
    title: z.string(),
    description: z.string().min(50),
    updated: isoDate,
  }),
});

export const collections = { guias, casos, servicios, equipo, paginas };
