/**
 * Shared facet-filter + search + reading-state logic for listing pages.
 *
 * Dimensions are data-driven by the buttons present on the page:
 *   - month  → data-month="YYYY-MM"
 *   - source → data-source="…"        (index.astro)
 *   - tag    → data-tags="a|b|c"      (index.astro + curated.astro)
 *
 * Extra features (all optional — elements absent on a page are skipped):
 *   - sort buttons   `.sort-btn[data-sort=date|score]` — score sort uses
 *     flex `order` so DOM stays put; day headers hide in score mode
 *   - toggle buttons `.toggle-btn[data-toggle=unread|bm]`
 *   - bookmark stars `.bm-btn[data-id]`  (localStorage `apb-bm`)
 *   - read state     localStorage `apb-read` (based on reading progress)
 *   - density toggle `#density` — body.compact hides summaries
 *   - keyboard: `/` focus search, j/k move, Enter open, b bookmark
 *   - daily collapse `.post-item[data-extra]` hidden until its day's
 *     `.day-more .more-btn` is clicked; only in date sort with no filter
 *   - day jump      `.day-cell[data-jump=YYYY-MM-DD]` scrolls to that day
 *   - filter state mirrored into location.hash (shareable)
 *
 * The search input is debounced (150 ms); facet clicks apply immediately.
 */

type Dim = 'month' | 'source' | 'tag';
const DIMS: Dim[] = ['month', 'source', 'tag'];

const LS_READ = 'apb-read';
const LS_BM = 'apb-bm';
const LS_COMPACT = 'apb-compact';

import { loadSet, saveSet, bookmark } from './library';
import { queryTerms } from '../topics';

function debounce<T extends (...args: unknown[]) => void>(fn: T, ms: number): T {
  let timer: ReturnType<typeof setTimeout>;
  return ((...args: unknown[]) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  }) as T;
}

/**
 * 綁在 window / document 上的 listener 專用。ClientRouter 軟導航只換 <body>，
 * 這些全域 listener 不會隨舊 DOM 消失，因此每次 initFilter() 都先 abort 上一輪，
 * 否則切 N 次 tab 就累積 N 組 keydown/hashchange handler。
 * 掛在元素上的 listener 不需處理——那些元素本來就會被 swap 掉。
 */
let globalListeners: AbortController | null = null;

let mounted = false;

/**
 * 列表頁的進入點。index.astro 與 curated.astro 共用同一個 module 實例，
 * 各自呼叫時只會真正註冊一次，避免每次導航把 initFilter 跑兩遍。
 * astro:page-load 首次載入也會觸發，所以不需另外呼叫 initFilter()。
 */
export function mountFilter(): void {
  if (mounted) return;
  mounted = true;
  document.addEventListener('astro:page-load', initFilter);
}

export function initFilter(): void {
  const searchEl = document.getElementById('search') as HTMLInputElement | null;
  globalListeners?.abort();
  // 非列表頁（trending / papers / 詳情頁）也會收到 astro:page-load，直接早退。
  if (!searchEl && !document.querySelector('.post-item')) return;

  globalListeners = new AbortController();
  const { signal } = globalListeners;

  document.getElementById('focus-search')?.addEventListener('click', () => {
    searchEl?.focus();
    searchEl?.scrollIntoView({ block: 'center' });
  });
  const resetEl = document.getElementById('reset') as HTMLButtonElement | null;
  const resultCountEl = document.getElementById('result-count');
  const emptyEl = document.querySelector<HTMLElement>('.empty');
  const items = [...document.querySelectorAll<HTMLElement>('.post-item')];
  const facetBtns = [...document.querySelectorAll<HTMLButtonElement>('.facet-btn')];
  const sortBtns = [...document.querySelectorAll<HTMLButtonElement>('.sort-btn')];
  const toggleBtns = [...document.querySelectorAll<HTMLButtonElement>('.toggle-btn')];
  const dayHeaders = [...document.querySelectorAll<HTMLElement>('.day-header')];
  const densityBtn = document.getElementById('density');
  const moreRows = [...document.querySelectorAll<HTMLElement>('.day-more')];
  const dayCells = [...document.querySelectorAll<HTMLButtonElement>('.day-cell')];
  // 已展開的日子：只存記憶體，重新整理就回到收合
  const expanded = new Set<string>();

  const read = loadSet(LS_READ);
  const bm = loadSet(LS_BM);
  const helpful = loadSet('apb-helpful'),
    shallow = loadSet('apb-shallow');

  const follow = loadSet('apb-follow'),
    less = loadSet('apb-less');
  const status = document.getElementById('search-status');
  const panel = document.getElementById('facets');
  const toggle = document.getElementById('facets-toggle');
  toggle?.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(panel?.classList.toggle('open')));
  });
  const text = new Map(
    items.map((i) => [
      i,
      i.dataset.search ?? [i.textContent, i.dataset.source, i.dataset.tags].join(' ').toLowerCase(),
    ]),
  );
  let index: Record<string, string> | undefined;
  let fetching = false;
  let failed = false;
  async function fetchIndex(url: string) {
    fetching = true;
    try {
      const response = await fetch(url, { signal });
      if (!response.ok) throw Error();
      index = await response.json();
    } catch {
      failed = true;
    }
    if (!signal.aborted) {
      fetching = false;
      apply();
    }
  }
  const state: Record<string, string> = {
    q: '',
    month: '',
    source: '',
    tag: '',
    sort: 'date',
    unread: '',
    bm: '',
  };

  // --- 已讀 / 收藏狀態渲染 ---
  for (const item of items) {
    const id = item.dataset.id ?? '';
    item.classList.toggle('is-read', read.has(id));
    item.classList.toggle('is-bm', bm.has(id));
  }

  // --- 「今天 / 昨天」相對標籤（client 端判定，避免 build 時間誤差）---
  const todayStr = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
  const yesterdayStr = new Date(Date.now() - 16 * 3600000).toISOString().slice(0, 10);
  for (const h of dayHeaders) {
    const rel = h.querySelector<HTMLElement>('.day-rel');
    if (!rel) continue;
    if (h.dataset.day === todayStr) rel.textContent = '今天';
    else if (h.dataset.day === yesterdayStr) rel.textContent = '昨天';
  }

  function checkDim(item: HTMLElement, dim: Dim): boolean {
    const val = state[dim];
    if (!val) return true;
    if (dim === 'tag') return (item.dataset.tags ?? '').split('|').includes(val);
    return item.dataset[dim] === val;
  }

  function hasFilter(): boolean {
    return !!(state.q || state.month || state.source || state.tag || state.unread || state.bm);
  }

  function apply(): void {
    if (signal.aborted) return;
    const terms = queryTerms(state.q);
    if (state.q && searchEl?.dataset.index && !index && !failed && !fetching)
      void fetchIndex(searchEl.dataset.index);
    if (status)
      status.textContent =
        state.q && fetching
          ? '全文載入中 · '
          : state.q && failed
            ? '僅搜尋卡片 · '
            : state.sort === 'personal'
              ? '依主題偏好、回饋、收藏與品質排序 · '
              : '';
    const affinity = new Map<string, number>();
    if (state.sort === 'personal')
      for (const item of items) {
        const id = item.dataset.id ?? '';
        const weight = (bm.has(id) ? 3 : 0) + (helpful.has(id) ? 5 : 0) - (shallow.has(id) ? 5 : 0);
        if (!weight) continue;
        for (const tag of (item.dataset.tags ?? '').split('|').slice(0, 3))
          affinity.set(tag, (affinity.get(tag) ?? 0) + weight);
      }
    const label = document.querySelector<HTMLElement>('.pick-label');
    if (label) label.hidden = hasFilter() || state.sort !== 'date';
    let visible = 0;
    const dayVisible = new Map<string, number>();
    const dayCollapsed = new Map<string, number>();
    // 有篩選時範圍已經縮小，再藏一層會讓人以為沒結果；分數排序是看全排名
    const collapsing = state.sort === 'date' && !hasFilter();
    for (const item of items) {
      const okSearch =
        !state.q ||
        terms.some(
          (t) => text.get(item)?.includes(t) || index?.[item.dataset.id ?? '']?.includes(t),
        );
      const okDims = DIMS.every((d) => checkDim(item, d));
      const okUnread = !state.unread || !read.has(item.dataset.id ?? '');
      const okBm = !state.bm || bm.has(item.dataset.id ?? '');
      const match = okSearch && okDims && okUnread && okBm;
      const day = item.dataset.day ?? '';
      const extra = item.dataset.extra !== undefined;
      const folded = match && collapsing && extra && !expanded.has(day);
      item.hidden = !match || folded;
      if (match) {
        visible++;
        dayVisible.set(day, (dayVisible.get(day) ?? 0) + 1);
      }
      if (collapsing && extra) dayCollapsed.set(day, (dayCollapsed.get(day) ?? 0) + 1);
      const score = Number(item.dataset.score ?? -1);
      let rank = score;
      if (state.sort === 'personal') {
        rank = score < 0 ? 50 : score;
        for (const tag of (item.dataset.tags ?? '').split('|').slice(0, 3))
          rank += follow.has(tag)
            ? 80
            : less.has(tag)
              ? -100
              : Math.max(-15, Math.min(15, affinity.get(tag) ?? 0));
      }
      item.style.order = state.sort === 'date' ? '' : String(-Math.round(rank));
      if (!match || folded) item.classList.remove('kbd-focus');
    }

    // 日期標頭：score 模式全部隱藏；date 模式隱藏該日 0 篇的
    for (const h of dayHeaders) {
      h.hidden = state.sort !== 'date' || !(dayVisible.get(h.dataset.day ?? '') ?? 0);
    }

    for (const row of moreRows) {
      const day = row.dataset.day ?? '';
      const n = dayCollapsed.get(day) ?? 0;
      row.hidden = !n;
      const label = row.querySelector<HTMLElement>('.more-label');
      if (label) label.textContent = expanded.has(day) ? '收合 ▴' : `再顯示 ${n} 篇 ▾`;
    }

    for (const cell of dayCells) {
      cell.disabled = !(dayVisible.get(cell.dataset.jump ?? '') ?? 0);
    }

    if (resultCountEl) resultCountEl.textContent = String(visible);
    if (emptyEl) emptyEl.hidden = visible !== 0;
    if (resetEl)
      resetEl.hidden = !(
        state.q ||
        state.month ||
        state.source ||
        state.tag ||
        state.unread ||
        state.bm
      );

    for (const btn of facetBtns) {
      const t = btn.dataset.type ?? '';
      btn.classList.toggle('active', state[t] === btn.dataset.value);
    }
    for (const btn of sortBtns) {
      btn.classList.toggle('active', btn.dataset.sort === state.sort);
    }
    for (const btn of toggleBtns) {
      btn.classList.toggle('active', !!state[btn.dataset.toggle ?? '']);
    }
    syncHash();
  }

  // --- URL hash 同步（可分享篩選狀態）---
  function syncHash(): void {
    const p = new URLSearchParams();
    for (const k of ['q', 'month', 'source', 'tag', 'unread', 'bm']) {
      if (state[k]) p.set(k, state[k]);
    }
    if (state.sort !== 'date') p.set('sort', state.sort);
    const s = p.toString();
    // state 一律沿用現有的：Astro ClientRouter 在此存 {index, scrollX, scrollY}，
    // 寫成 null 會讓它的 popstate handler 不接手（上一頁 URL 退了但畫面不變）。
    // syncHash() 在初始化路徑就會被呼叫，光載入頁面就足以清掉。
    history.replaceState(history.state, '', s ? `#${s}` : location.pathname);
  }

  function readHash(): void {
    const p = new URLSearchParams(location.hash.slice(1));
    for (const k of ['q', 'month', 'source', 'tag', 'unread', 'bm']) {
      state[k] = p.get(k) ?? '';
    }
    const sort = p.get('sort');
    state.sort = sort === 'score' || sort === 'personal' ? sort : 'date';
    if (searchEl) searchEl.value = state.q;
  }

  // 同頁 hash 導航（如詳情頁 tag 連結回列表）不會 reload，需監聽重新套用
  window.addEventListener(
    'hashchange',
    () => {
      readHash();
      apply();
    },
    { signal },
  );

  const debouncedApply = debounce(apply, 150);

  searchEl?.addEventListener('input', () => {
    state.q = searchEl.value.trim().toLowerCase();
    debouncedApply();
  });

  for (const btn of facetBtns) {
    btn.addEventListener('click', () => {
      const type = btn.dataset.type as Dim;
      if (!DIMS.includes(type)) return;
      const value = btn.dataset.value ?? '';
      state[type] = state[type] === value ? '' : value;
      panel?.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
      apply();
    });
  }

  for (const btn of sortBtns) {
    btn.addEventListener('click', () => {
      state.sort = btn.dataset.sort ?? 'date';
      apply();
    });
  }

  for (const btn of toggleBtns) {
    btn.addEventListener('click', () => {
      const key = btn.dataset.toggle ?? '';
      state[key] = state[key] ? '' : '1';
      apply();
    });
  }

  for (const row of moreRows) {
    row.querySelector('.more-btn')?.addEventListener('click', () => {
      const day = row.dataset.day ?? '';
      if (expanded.has(day)) expanded.delete(day);
      else expanded.add(day);
      apply();
    });
  }

  // 捲到該日第一篇看得到的文章，而不是日期標題：標題是 sticky，
  // 黏住時它的位置就是畫面頂端，scrollIntoView 會原地不動
  for (const cell of dayCells) {
    cell.addEventListener('click', () => {
      const day = cell.dataset.jump ?? '';
      const first = items.find((i) => !i.hidden && i.dataset.day === day);
      first?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  }

  resetEl?.addEventListener('click', () => {
    for (const k of ['q', 'month', 'source', 'tag', 'unread', 'bm']) state[k] = '';
    if (searchEl) searchEl.value = '';
    apply();
  });

  // --- 收藏星號 ---
  function toggleBm(item: HTMLElement): void {
    const id = item.dataset.id ?? '';
    if (!id) return;
    if (bm.has(id)) bm.delete(id);
    else bm.add(id);
    void bookmark(id, bm.has(id)).catch(() => {
      if (signal.aborted) return;
      const stored = loadSet(LS_BM).has(id);
      if (stored) bm.add(id);
      else bm.delete(id);
      item.classList.toggle('is-bm', stored);
      apply();
      if (status)
        status.textContent = stored ? '已收藏，快照無法儲存。' : '收藏未儲存，請檢查瀏覽器空間。';
    });
    item.classList.toggle('is-bm', bm.has(id));
    if (state.bm || state.sort === 'personal') apply(); // 收藏篩選中取消收藏 → 即時消失
  }

  for (const btn of document.querySelectorAll<HTMLButtonElement>('.bm-btn')) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const item = btn.closest<HTMLElement>('.post-item');
      if (item) toggleBm(item);
    });
  }

  // --- 精簡模式 ---
  try {
    document.body.classList.toggle('compact', localStorage.getItem(LS_COMPACT) === '1');
  } catch {
    /* 儲存空間受限時仍提供篩選 */
  }
  densityBtn?.addEventListener('click', () => {
    const on = document.body.classList.toggle('compact');
    try {
      localStorage.setItem(LS_COMPACT, on ? '1' : '0');
    } catch {
      /* 僅在當頁套用 */
    }
  });

  // --- 鍵盤操作 ---
  let cursor = -1;
  function visibleItems(): HTMLElement[] {
    return items
      .filter((i) => !i.hidden)
      .sort((a, b) => Number(a.style.order) - Number(b.style.order));
  }
  function moveCursor(delta: number): void {
    const vis = visibleItems();
    if (!vis.length) return;
    const current = vis.findIndex((i) => i.classList.contains('kbd-focus'));
    const next = Math.min(vis.length - 1, Math.max(0, (current === -1 ? -1 : current) + delta));
    for (const i of items) i.classList.remove('kbd-focus');
    vis[next].classList.add('kbd-focus');
    vis[next].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    cursor = next;
  }

  document.addEventListener(
    'keydown',
    (e) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        if (e.key === 'Escape') (target as HTMLInputElement).blur();
        return;
      }
      if (e.key === 'Enter' && target.closest?.('button, a, summary, select, [contenteditable]'))
        return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === '/') {
        e.preventDefault();
        searchEl?.focus();
      } else if (e.key === 'j') {
        moveCursor(1);
      } else if (e.key === 'k') {
        moveCursor(-1);
      } else if (e.key === 'Enter' && cursor >= 0) {
        const focused = document.querySelector<HTMLElement>('.post-item.kbd-focus a.post-link');
        focused?.click();
      } else if (e.key === 'b' && cursor >= 0) {
        const focused = document.querySelector<HTMLElement>('.post-item.kbd-focus');
        if (focused) toggleBm(focused);
      }
    },
    { signal },
  );

  readHash();
  apply();
}

// 詳情頁呼叫：標記已讀
export function markRead(id: string): void {
  const read = loadSet(LS_READ);
  if (read.has(id)) return;
  read.add(id);
  saveSet(LS_READ, read);
}
