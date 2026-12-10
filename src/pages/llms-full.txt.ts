// Every guide and case as Markdown in one file, for agents that want the whole corpus.
import type { APIRoute } from 'astro';
import { getCases, getGuides } from '../lib/content';
import { caseMarkdown, guideMarkdown } from '../lib/markdown';
import { GET as calculatorMarkdown } from './herramientas/que-automatizar-primero.md';
import { GET as assistantDemoMarkdown } from './herramientas/asistente-osix.md';
import { org } from '../site';

export const GET: APIRoute = async () => {
  const [cases, guides] = await Promise.all([getCases(), getGuides()]);
  const calculator = await (await calculatorMarkdown({} as any)).text();
  const assistantDemo = await (await assistantDemoMarkdown({} as any)).text();
  const parts = [`# ${org.name}: casos, guías y herramientas\n\n> ${org.description}\n`, ...cases.map(caseMarkdown), ...guides.map(guideMarkdown), calculator, assistantDemo];
  return new Response(parts.join('\n\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
