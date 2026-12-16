// These tests guard the content model: what the site claims must be internally consistent,
// independently of whether the network is up (receipt verification lives in `npm run check`).
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { aboutPassages } from '../src/lib/about.ts';
import { buildCorpus, splitBody } from '../src/lib/corpus.ts';
import { diagramProblems } from '../src/lib/diagram.ts';
import { site } from '../src/data/site.ts';
import { ROOT, loadProjects, splitFrontmatter } from '../src/lib/load-projects.ts';
import { allReceipts, findRepo } from '../src/lib/receipts.ts';
import { suiteTally } from '../src/lib/verdict.ts';

const entries = loadProjects();
const flagship = entries.filter((e) => e.data.tier === 'flagship');

// The approved homepage copy, in homepage order: id, title, summary, first three tags, first link, highlight.
const HOMEPAGE: [string, string, string, string[], { label: string; url: string }, string][] = [
  ["bao-jobs", "Bao Jobs", "A live AI job platform I built and run solo. It shows only jobs open where you live, tailors your CV without inventing facts, and Speedrun fills up to 20 applications through a Chrome extension.", ["Python", "PostgreSQL", "Next.js"], {"label": "Live site", "url": "https://baojobs.pro"}, "790k+ jobs · 28k companies · solo"],
  ["text-to-sql-guardrails", "Multilingual Text-to-SQL", "My agent answers questions in English, Arabic and Urdu. It ran the correct query on 51 of 60 development questions and 16 of 24 harder, unseen ones.", ["FastAPI", "Qwen", "sqlglot"], {"label": "Code", "url": "https://github.com/Adilmp/text-to-sql-guardrails"}, "85% development · 67% unseen"],
  ["bookmind", "BookMind", "I combined keyword search and embeddings to answer questions with citations. The right chapter appeared in the top five results for 36 of 38 questions.", ["Python", "BM25", "Ollama"], {"label": "Code", "url": "https://github.com/Adilmp/bookmind"}, "95% Recall@5"],
  ["job-triage", "LangGraph job screening", "I added a classifier before a local LLM and kept a human approval step. This cut model calls by 46%.", ["LangGraph", "Redis", "Postgres"], {"label": "Code", "url": "https://github.com/Adilmp/job-triage"}, "46% fewer LLM calls"],
  ["reel-factory", "Reel Factory", "I built a pipeline that turns an idea into a narrated vertical video with timed captions and 3D scenes.", ["FFmpeg", "Whisper", "Blender"], {"label": "Reels", "url": "https://drive.google.com/drive/folders/1VA7VemmtiTizIysJdBlgzjE0NzBuevYL?usp=sharing"}, "40+ reels · 29 templates"],
  ["voice-and-speech", "Voice and Speech AI", "I built a phone agent for patient registration and a pipeline that translates Urdu lectures into English text.", ["Vapi", "FastAPI", "Whisper"], {"label": "Code", "url": "https://github.com/Adilmp/voice-patient-registration"}, "4 voice tools · 30 tests"],
  ["computer-vision", "Computer Vision", "Our team classified 21 table-tennis video classes at 85.8% validation accuracy. I built the API that serves predictions on a CPU.", ["PyTorch", "VideoMAE", "ONNX"], {"label": "Model", "url": "https://huggingface.co/Adilmp/table-tennis-videomae"}, "1–2 seconds per clip on CPU"],
];

describe('project files', () => {
  it('has exactly the seven homepage projects, in order', () => {
    expect(entries.map((e) => e.id)).toEqual(HOMEPAGE.map(([id]) => id));
  });
  it('has three full case studies and four overviews', () => {
    expect(flagship.map((e) => e.id)).toEqual(['text-to-sql-guardrails', 'bookmind', 'computer-vision']);
    expect(entries.filter((e) => e.data.tier === 'overview').map((e) => e.id)).toEqual(['bao-jobs', 'job-triage', 'reel-factory', 'voice-and-speech']);
  });
  it.each(flagship.map((e) => [e.id, e] as const))('%s: every receipt names a repo it declares and every public repo is pinned', (_id, e) => {
    for (const { where, receipt } of allReceipts(e.data)) {
      expect(findRepo(e.data, receipt.repo), where).toBeDefined();
    }
    for (const r of e.data.repos) if (r.visibility === 'public') expect(r.ref, r.name).toMatch(/^[0-9a-f]{40}$/);
  });
  it.each(flagship.map((e) => [e.id, e] as const))('%s: diagram is honest and has at least one trace', (_id, e) => {
    expect(diagramProblems(e.data.diagram!)).toEqual([]);
    expect(e.data.diagram!.traces.length).toBeGreaterThan(0);
  });
  it('publishes failures: no suite is all green', () => {
    const t = suiteTally(flagship);
    expect(t.fail).toBeGreaterThan(0);
    expect(t.inconclusive).toBeGreaterThan(0);
    expect(t.total).toBe(t.pass + t.fail + t.inconclusive);
  });
  it('keeps copy free of em dashes (an easy tell of machine-written text)', () => {
    for (const e of entries) {
      const raw = readFileSync(join(ROOT, 'src', 'content', 'projects', `${e.id}.md`), 'utf8');
      expect(raw.includes('—'), e.id).toBe(false);
    }
  });
  it('rejects a file with no frontmatter', () => {
    expect(() => splitFrontmatter('# just markdown')).toThrow(/frontmatter/);
  });
});

describe('CV download', () => {
  it('serves a real PDF from /public', () => {
    expect(site.cv).toBeTruthy();
    const file = join(ROOT, 'public', site.cv!.replace(/^\//, ''));
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(file).subarray(0, 5).toString()).toBe('%PDF-');
    expect(site.cvFilename).toMatch(/\.pdf$/);
  });
});

describe('homepage', () => {
  it.each(HOMEPAGE)('%s: shows the approved copy', (id, title, summary, tags, link, highlight) => {
    const p = entries.find((e) => e.id === id)!.data;
    expect(p.title).toBe(title);
    expect(p.summary).toBe(summary);
    expect(p.stack.slice(0, 3)).toEqual(tags);
    expect(p.links[0]).toEqual(link);
    expect(p.highlight).toBe(highlight);
  });
  it.each(entries.map((e) => [e.id, e] as const))('%s: has a role line and a story', (_id, e) => {
    expect(e.data.role?.length ?? 0).toBeGreaterThan(10);
    expect(splitBody(e.body).length).toBeGreaterThan(0);
  });
});

describe('search corpus', () => {
  const corpus = buildCorpus(entries, aboutPassages);
  it('has unique passage ids', () => {
    const ids = corpus.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('links every passage to a page that exists', () => {
    const slugs = new Set(entries.map((e) => e.id));
    for (const p of corpus) {
      if (p.project === 'about') {
        expect(p.href).toBe('/#about');
        continue;
      }
      expect(slugs.has(p.project), p.id).toBe(true);
      expect(p.href).toMatch(new RegExp(`^/projects/${p.project}#`));
    }
  });
  it('can find every project', () => {
    for (const e of entries) expect(corpus.some((p) => p.id === `${e.id}:summary`), e.id).toBe(true);
  });
  it('splits a body into sections by ## headings', () => {
    expect(splitBody('intro\n\n## One\nalpha\n\n## Two\nbeta')).toEqual([
      { heading: 'Overview', text: 'intro' },
      { heading: 'One', text: 'alpha' },
      { heading: 'Two', text: 'beta' },
    ]);
  });
});

describe('search evaluation inputs', () => {
  const gold = JSON.parse(readFileSync(join(ROOT, 'src', 'data', 'search-gold.json'), 'utf8')).questions as { q: string; split: string; expect: string[] | null }[];
  const known = new Set([...entries.map((e) => e.id), 'about']);
  it('only expects projects that exist', () => {
    for (const g of gold) for (const id of g.expect ?? []) expect(known.has(id), g.q).toBe(true);
  });
  it('keeps a held-out split with answerable and off-topic questions', () => {
    const test = gold.filter((g) => g.split === 'test');
    expect(test.filter((g) => g.expect).length).toBeGreaterThanOrEqual(8);
    expect(test.filter((g) => !g.expect).length).toBeGreaterThanOrEqual(5);
  });
  it('asks at least one answerable question about every project', () => {
    for (const e of entries) expect(gold.some((g) => g.expect?.includes(e.id)), e.id).toBe(true);
  });
  it('has no question in both splits', () => {
    const dev = new Set(gold.filter((g) => g.split === 'dev').map((g) => g.q.toLowerCase()));
    for (const g of gold.filter((x) => x.split === 'test')) expect(dev.has(g.q.toLowerCase()), g.q).toBe(false);
  });
});
