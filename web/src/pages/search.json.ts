import { getCollection } from 'astro:content';
import { idDate, recentCutoff } from '../utils';
import { loadEnrichment, enrichmentKey } from '../enrich';
import { loadRaw, lookupRaw } from '../raw';

export async function GET() {
  const cutoff = recentCutoff(),
    scored = loadEnrichment(),
    raw = loadRaw();
  const entries = (await getCollection('posts'))
    .filter((p) => idDate(p.id) >= cutoff)
    .map((p) => {
      const day = p.id.slice(0, 10);
      const source = lookupRaw(raw, p.data.url, day);
      const abstract =
        scored.get(enrichmentKey(day, p.data.url))?.abstract ??
        (source?.collectedDate === day ? source.abstract : '');
      return [p.id, [p.data.title, p.body, abstract].join(' ').toLowerCase()];
    });
  return Response.json(Object.fromEntries(entries));
}
