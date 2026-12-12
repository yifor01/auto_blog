import { describe, it, expect } from 'vitest';
import { evidenceGroups, readableNote } from './evidence';
const claim = '| 成本 | 2 元 | 5 元 |';
const body = '| 指標 | 中位數 | 平均數 |\n|---|---:|---:|\n' + claim;
const row = { claim, excerpt: 'Median cost 2' };
describe('查證排版', () => {
  it('相鄰相同引文只列一次，保留每項主張與正確欄名', () => {
    const groups = evidenceGroups([{ claim: '🎣 成本', excerpt: row.excerpt }, row], body);
    expect(groups).toHaveLength(1);
    expect(groups[0].claims).toEqual([
      { text: '成本', values: [] },
      {
        text: '成本',
        values: [
          { label: '中位數', value: '2 元' },
          { label: '平均數', value: '5 元' },
        ],
      },
    ]);
  });
  it('未比對的項目各自提示，重複列不猜標頭', () => {
    const missing = { claim, excerpt: '' };
    const groups = evidenceGroups([missing, missing], body + '\n' + body);
    expect(groups).toHaveLength(2);
    expect(groups[0].claims[0].values[0]).toEqual({ label: '第 2 欄', value: '2 元' });
  });
  it('只轉換有完整對應的表格，保留其他分隔符號', () => {
    expect(readableNote(body.replaceAll('\n', ' '), body)).toContain(
      '成本（中位數 2 元、平均數 5 元）',
    );
    expect(readableNote('A | B', body)).toBe('A | B');
  });
});
