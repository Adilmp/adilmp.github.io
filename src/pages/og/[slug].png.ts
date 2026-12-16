import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../../data/site.ts';
import { renderOg, type OgInput } from '../../lib/og.ts';
import { getProjects } from '../../lib/projects.ts';

// One card for the home page and one per project, all tiers. Every card is built from the same
// project files as the case study, so the number on a card has the same receipt as the page.
export const getStaticPaths: GetStaticPaths = async () => {
  const projects = await getProjects();

  const home: OgInput = {
    title: site.name,
    subtitle: site.pitch,
    eyebrow: `${site.role} · ${site.location}`,
    statuses: projects.flatMap((e) => e.data.assertions.map((a) => a.status)),
  };

  return [
    { params: { slug: 'home' }, props: { input: home } },
    ...projects.map((e) => {
      const input: OgInput = {
        title: e.data.title,
        subtitle: e.data.tagline,
        eyebrow: e.data.tier === 'flagship' ? 'Case study' : 'Project',
        highlight: e.data.highlight,
        statuses: e.data.assertions.map((a) => a.status),
      };
      return { params: { slug: e.id }, props: { input } };
    }),
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props.input as OgInput);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=3600' } });
};
