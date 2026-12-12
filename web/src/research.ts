import { getCollection } from 'astro:content';
import { describe, eventKey, picks, limitation } from './reading';
import { loadLists } from './lists';
import { classify } from './topics';

interface EventNote {
  indices: number[];
  urls: string[];
  title: string;
  findings: string;
  differences: string;
  next_step: string;
}
interface PaperNote {
  url: string;
  problem: string;
  method: string;
  result: string;
  replication: string;
}
interface Report {
  day: string;
  events: EventNote[];
  papers: PaperNote[];
}
const files = import.meta.glob<Report>('../../output/digests/*_research.json', {
  eager: true,
  import: 'default',
});
const reports = new Map(Object.values(files).map((r) => [r.day, r]));
export function paperCard(day: string, url: string) {
  return reports.get(day)?.papers.find((p) => p.url === url);
}

function keywords(text: string) {
  return new Set(
    text
      .toLowerCase()
      .match(/[a-z][a-z0-9-]{3,}/g)
      ?.filter(
        (w) =>
          !/^(?:with|from|that|this|into|your|have|about|using|blog|more|than|what|where|when|make|will|first|models?|open|source|their|just|does|build|news|they|better|next|through|over|introducing|launches|releases|announces)$/.test(
            w,
          ),
      ) ?? [],
  );
}

export async function articles() {
  return (await getCollection('posts'))
    .map((p) => {
      const a = describe(p);
      const text = p.data.title + ' ' + a.title;
      return {
        ...a,
        source: p.data.source ?? '其他',
        pinned: p.data.pinned,
        rank: p.data.score ?? 0,
        event: eventKey(p.data.title),
        url: p.data.url,
        words: keywords(text),
        limit: p.data.insights?.limitations || limitation(p.body ?? ''),
        href: '/daily/' + p.id,
      };
    })
    .sort((a, b) => b.day.localeCompare(a.day) || b.rank - a.rank);
}
export type Article = Awaited<ReturnType<typeof articles>>[number];

// 和靜態頁相同，同日 slug 碰撞時保留第一筆。
export function resources() {
  const seen = new Set<string>();
  return loadLists()
    .flatMap((d) =>
      [
        ...[...d.papers.hf, ...d.papers.others].map((e) => ({ ...e, type: 'papers' })),
        ...d.github.map((e) => ({ ...e, type: 'trending' })),
      ].map((e) => ({
        href: '/' + e.type + '/' + d.date + '_' + e.slug,
        type: e.type,
        day: d.date,
        title: e.title,
        words: keywords(e.title),
        topics: classify(e.title + ' ' + e.abstract.slice(0, 200)),
        url: e.url,
        refs: (
          e.abstract.match(/https?:\/\/(?:github\.com|arxiv\.org)\/[\w.-]+\/[\w.-]+/gi) ?? []
        ).map((s) => s.toLowerCase().replace(/\.$/, '')),
      })),
    )
    .filter((e) => {
      if (seen.has(e.href)) return false;
      seen.add(e.href);
      return true;
    });
}
type Link = {
  href: string;
  title: string;
  day: string;
  words: Set<string>;
  topics: string[];
  url?: string;
  refs?: string[];
};
export function related<T extends Link>(current: Link, pool: T[], n = 3) {
  return pool
    .filter((p) => p.href !== current.href && (!current.url || p.url !== current.url))
    .map((p) => {
      const common = p.topics.filter((t) => t !== '其他動態' && current.topics.includes(t));
      const words = [...p.words].filter((w) => current.words.has(w));
      const direct = !!(
        (p.url && current.refs?.includes(p.url.toLowerCase())) ||
        (current.url && p.refs?.includes(current.url.toLowerCase()))
      );
      return { p, score: direct ? 100 : common.length * 2 + words.length * 3, direct };
    })
    .filter((x) => x.score >= 3)
    .sort((a, b) => b.score - a.score || b.p.day.localeCompare(a.p.day))
    .slice(0, n)
    .map((x) => ({ ...x.p, relation: x.direct ? '摘要直接引用' : '主題相關' }));
}

export function events(items: Article[]) {
  const groups: { id: string; day: string; title: string; posts: Article[]; note?: EventNote }[] =
    [];
  const clustered = new Map<string, Article[]>();
  for (const a of items) {
    if (!a.event || reports.has(a.day)) continue;
    const key = a.day + '-' + a.event;
    if (!clustered.has(key)) clustered.set(key, []);
    clustered.get(key)!.push(a);
  }
  for (const [day, report] of reports) {
    for (const note of report.events) {
      const posts = note.urls
        .map((url) => items.find((p) => p.day === day && p.url === url))
        .filter((p): p is Article => !!p);
      if (posts.length !== note.urls.length) continue;
      groups.push({ id: posts[0].id, day, title: note.title, posts, note });
    }
  }
  for (const posts of clustered.values()) {
    if (new Set(posts.map((a) => a.source)).size < 2) continue;
    const first = posts[0];
    groups.push({ id: first.id, day: first.day, title: first.event!.toUpperCase(), posts });
  }
  return groups.sort((a, b) => b.day.localeCompare(a.day));
}

export function weekly(items: Article[], end: string) {
  const day = (offset: number) =>
    new Date(Date.parse(end) - offset * 86400000).toISOString().slice(0, 10);
  const current = items.filter((a) => a.day >= day(6) && a.day <= end);
  const prior = items.filter((a) => a.day >= day(13) && a.day < day(6));
  const trends = [...new Set(current.flatMap((a) => a.topics))]
    .filter((t) => t !== '其他動態')
    .map((topic) => {
      const posts = current.filter((a) => a.topics.includes(topic));
      const previous = prior.filter((a) => a.topics.includes(topic));
      const change = prior.length
        ? Math.round(1000 * (posts.length / current.length - previous.length / prior.length)) / 10
        : null;
      return { topic, posts, previous, change, sources: new Set(posts.map((p) => p.source)).size };
    })
    .sort((a, b) => b.posts.length - a.posts.length);
  const rising = trends
    .filter((t) => t.change != null && t.change > 0 && t.sources >= 2)
    .sort((a, b) => b.change! - a.change!)[0];
  return { current, prior, rising, from: day(6), end, trends, highlights: picks(current, 5) };
}

export async function suggestionsFor(kind: 'papers' | 'trending') {
  const posts = await articles(),
    library = resources();
  const selected = new Map(library.map((r) => [r.href, r]));
  const others = library.filter((p) => p.type !== kind);
  return (slug: string) => {
    const current = selected.get('/' + kind + '/' + slug)!;
    return { posts: related(current, posts), others: related(current, others) };
  };
}
