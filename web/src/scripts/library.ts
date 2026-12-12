export function loadSet(key: string): Set<string> {
  try {
    const values = JSON.parse(localStorage.getItem(key) ?? '[]');
    return new Set(Array.isArray(values) ? values.filter((v) => typeof v === 'string') : []);
  } catch {
    return new Set();
  }
}
export function saveSet(key: string, values: Set<string>) {
  try {
    localStorage.setItem(key, JSON.stringify([...values]));
    return true;
  } catch {
    return false;
  }
}

export function preference(tag: string) {
  return loadSet('apb-follow').has(tag) ? 1 : loadSet('apb-less').has(tag) ? -1 : 0;
}

export function setPreference(tag: string, value: number) {
  const follow = loadSet('apb-follow'),
    less = loadSet('apb-less');
  follow.delete(tag);
  less.delete(tag);
  if (value === 1) follow.add(tag);
  if (value === -1) less.add(tag);
  return saveSet('apb-follow', follow) && saveSet('apb-less', less);
}

export interface Snapshot {
  id: string;
  title: string;
  text: string;
  source: string;
  saved: string;
}
// 快照只保存文字，來源頁即使過期也能讀，避免重播外來 HTML。
function store<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>) {
  return new Promise<T>((resolve, reject) => {
    const req = indexedDB.open('apb-library', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('articles', { keyPath: 'id' });
    req.onerror = () => reject(req.error);
    req.onsuccess = () => {
      const db = req.result;
      const tx = db.transaction('articles', mode);
      const result = action(tx.objectStore('articles'));
      tx.oncomplete = () => resolve(result.result);
      tx.onabort = () => reject(tx.error);
      db.close();
    };
  });
}
export function snapshots() {
  return store<Snapshot[]>('readonly', (s) => s.getAll());
}

export async function bookmark(id: string, enabled: boolean, doc?: Document) {
  const ids = loadSet('apb-bm');
  if (enabled) ids.add(id);
  else ids.delete(id);
  if (!saveSet('apb-bm', ids)) throw Error('此瀏覽器無法儲存收藏');
  if (!enabled) return store('readwrite', (s) => s.delete(id));
  if (!doc) {
    const response = await fetch('/daily/' + encodeURIComponent(id) + '/');
    if (!response.ok) throw Error('無法讀取文章');
    doc = new DOMParser().parseFromString(await response.text(), 'text/html');
  }
  const prose = doc.querySelector('.prose');
  if (!prose || doc.querySelector<HTMLElement>('[data-reader]')?.dataset.reader !== id)
    throw Error('無法確認文章');
  const saved: Snapshot = {
    id,
    title: doc.querySelector('h1')?.textContent ?? id,
    text: Array.from(prose.children, (p) => p.textContent?.trim()).join('\n\n'),
    source: doc.querySelector<HTMLAnchorElement>('.src-link')?.href ?? '',
    saved: new Date().toISOString(),
  };
  if (loadSet('apb-bm').has(id)) await store('readwrite', (s) => s.put(saved));
}
