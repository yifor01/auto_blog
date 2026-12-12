import { classify } from './topics';
import { excerpt } from './utils';

function clean(line: string) {
  return line
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*|__|`/g, '')
    .trim();
}
export function heading(body = '') {
  const lines = body.split('\n').slice(0, 16).map(clean);
  const title = lines
    .find((l) => /^(?:#+\s*)?📌/.test(l))
    ?.replace(/^(?:#+\s*)?📌\s*(?:標題[：:]\s*)?/, '');
  const label = /^(?:#+\s*)?(?:[⚡💡📍]\s*)?TL\s*;?\s*DR\s*[：:｜-]?\s*/i;
  const i = lines.findIndex((l) => label.test(l));
  const summary = i < 0 ? '' : lines[i].replace(label, '') || lines.slice(i + 1).find(Boolean);
  return { title, summary: summary || excerpt(body.replace(/^.*📌.*$/m, '')) };
}

export function describe(p: {
  id: string;
  body?: string;
  data: { title: string; title_zh?: string; tldr?: string };
}) {
  const parsed = heading(p.body);
  const title = p.data.title_zh || parsed.title || p.data.title;
  const summary = p.data.tldr || parsed.summary;
  let tags = classify(title + ' ' + p.data.title + ' ' + summary);
  if (!tags.length) tags = classify((p.body ?? '').slice(0, 450));
  return {
    id: p.id,
    day: p.id.slice(0, 10),
    title,
    summary,
    topics: tags.length ? tags.slice(0, 3) : ['其他動態'],
  };
}

interface Candidate {
  topics: string[];
  source: string;
  event?: string;
  pinned: boolean;
  rank: number;
}
export function picks<T extends Candidate>(articles: T[], limit = 5): T[] {
  const pool = [...articles].sort((a, b) => b.rank - a.rank);
  const out: T[] = [];
  const used = new Set<string>();
  // 保留一個官方席位，先分散事件、主題及來源，再放寬限制補足名額。
  const take = (a: T) => {
    out.push(a);
    if (a.event) used.add(a.event);
  };
  const first = pool.find((a) => a.pinned);
  if (first && limit) take(first);
  for (let pass = 0; pass < 4; pass++) {
    for (const a of pool) {
      if (out.length >= limit) return out;
      if (out.includes(a) || (pass < 3 && a.event && used.has(a.event))) continue;
      if (pass < 2 && out.some((b) => b.topics[0] === a.topics[0])) continue;
      if (!pass && out.some((b) => b.source === a.source)) continue;
      take(a);
    }
  }
  return out;
}

// 僅在有明確產品名稱及版本時聚合。比較文不指定唯一事件。
export function eventKey(title: string) {
  const normalized = title.toLowerCase().replace(/[‑–—]/g, '-');
  const ids = new Set(
    [
      ...normalized.matchAll(
        /\b([a-z][a-z0-9]{1,24})[ -]?(v?\d{1,2}\.\d{1,2}(?:\.\d+)?)(?![\d.])((?:-[a-z0-9]+)*)(?: (astra|sol|mini|flash|pro|omni|live|turbo)\b)?/g,
      ),
    ]
      .filter(
        (m) =>
          ![
            'version',
            'from',
            'to',
            'by',
            'in',
            'of',
            'at',
            'and',
            'for',
            'the',
            'index',
            'bench',
          ].includes(m[1]),
      )
      .map((m) => m[1] + '-' + m[2] + m[3] + (m[4] ? '-' + m[4] : '')),
  );
  return ids.size === 1 ? [...ids][0] : undefined;
}

export function limitation(body: string) {
  const lines = body.split('\n').map(clean).filter(Boolean);
  const i = lines.findIndex((l) => l.startsWith('⚠'));
  if (i < 0) return '';
  const heading = lines[i].replace(/^⚠️?\s*/, '');
  const next = lines[i + 1];
  const content = next && !/^(?:\p{Extended_Pictographic}|#)/u.test(next) ? next : '';
  return [heading, content].filter(Boolean).join(' · ').slice(0, 180);
}
