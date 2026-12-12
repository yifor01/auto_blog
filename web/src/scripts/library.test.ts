import { expect, test, vi } from 'vitest';
import { setPreference, preference, loadSet, bookmark } from './library';
test('主題追蹤與降低推薦互斥，且可取消', () => {
  setPreference('推理加速', 1);
  expect(preference('推理加速')).toBe(1);
  setPreference('推理加速', -1);
  expect(preference('推理加速')).toBe(-1);
  setPreference('推理加速', 0);
  expect(preference('推理加速')).toBe(0);
});
test('無儲存權限時收藏回報失敗', async () => {
  vi.stubGlobal('localStorage', {
    setItem: () => {
      throw Error('denied');
    },
    getItem: () => null,
  });
  const fetchSpy = vi.fn();
  vi.stubGlobal('fetch', fetchSpy);
  try {
    await expect(bookmark('abc', true, document)).rejects.toThrow('此瀏覽器無法儲存收藏');
    expect(loadSet('apb-bm').has('abc')).toBe(false);
    expect(fetchSpy).not.toHaveBeenCalled();
  } finally {
    vi.unstubAllGlobals();
  }
});
