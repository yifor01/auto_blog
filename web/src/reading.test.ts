import { expect, test } from 'vitest';
import { describe as describePost, heading, eventKey, picks, limitation } from './reading';
import { enrichmentKey } from './enrich';
import { queryTerms } from './topics';

test('舊文章取中文標題和 TL;DR，優先讀新欄位', () => {
  const body = '📌 **測試標題**\n\n**TL;DR**：真正摘要\n\n長文';
  expect(heading(body)).toEqual({ title: '測試標題', summary: '真正摘要' });
  const post = describePost({
    body,
    id: '2026-12-12_test',
    data: { title: 'KV Cache', title_zh: '新標題', tldr: '新摘要' },
  });
  expect(post.title).toBe('新標題');
  expect(post.summary).toBe('新摘要');
  expect(post.topics).toContain('推理加速');
  expect(queryTerms('推理加速')).toContain('speculative decoding');
});
test('同網址跨日的評分獨立', () => {
  const url = 'http://example.org/post/';
  expect(enrichmentKey('2026-11-19', url)).not.toBe(enrichmentKey('2026-11-27', url));
  expect(enrichmentKey('2026-11-19', url)).toBe('2026-11-19|https://example.org/post');
});
test('首五篇兼顧官方、來源與主題', () => {
  const posts = Array.from({ length: 9 }, (_, i) => ({
    source: String(i),
    topics: [i < 5 ? '安全' : String(i)],
    pinned: i < 5,
    rank: 100 - i,
  }));
  const chosen = picks(posts);
  expect(chosen).toHaveLength(5);
  expect(chosen[0]).toBe(posts[0]);
  expect(new Set(chosen.map((p) => p.topics[0])).size).toBe(5);
});
test('同版本不同連字符可比對，比較文章不自動歸類', () => {
  expect(eventKey('GPT‑6.3 Astra')).toBe('gpt-6.3-astra');
  expect(eventKey('GPT-6.3 vs Opus 5.5')).toBeUndefined();
});

test('產品後綴與獨立段落', () => {
  expect(eventKey('Qwen3.8-LiveTranslate')).not.toBe(eventKey('Qwen3.8-Omni-Flash'));
  expect(limitation('⚠️ 僅在預覽版測試。\n\n🔗 來源')).toBe('僅在預覽版測試。');
  expect(limitation('⚠️ **沒有獨立評測**\n\n效能尚待確認。')).toContain('效能尚待確認');
});
