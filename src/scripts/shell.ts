import { matchesSearch } from '../utils/normalize-fa';
import { toFaDigits } from '../utils/paths';
import {
  computeCourseRecommendation,
  getLessonStatus,
  getStatusMeta,
  loadAcademyProgress,
  markLessonReadyForAssessment,
  PROGRESS_EVENT,
  type CompactLessonRef,
} from '../utils/academy-progress';

interface SearchEntry {
  kind: string;
  title: string;
  subtitle: string;
  url: string;
  blob: string;
}

const THEME_KEY = 'ai-info-theme-v1';
const FONT_KEY = 'ai-info-font-v1';

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.hasAttribute('hidden') && el.offsetParent !== null);
}

function setupFocusTrap(backdrop: HTMLElement, onClose: () => void): (trigger?: HTMLElement | null) => void {
  let lastTrigger: HTMLElement | null = null;

  const keyHandler = (e: KeyboardEvent) => {
    if (backdrop.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = getFocusable(backdrop);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const close = () => {
    backdrop.hidden = true;
    document.removeEventListener('keydown', keyHandler);
    onClose();
    lastTrigger?.focus();
  };

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  (backdrop as any).__closeModal = close;

  return (trigger?: HTMLElement | null) => {
    lastTrigger = trigger ?? (document.activeElement as HTMLElement | null);
    backdrop.hidden = false;
    document.addEventListener('keydown', keyHandler);
    const focusables = getFocusable(backdrop);
    focusables[0]?.focus();
  };
}

function initThemeAndFont(): void {
  const html = document.documentElement;
  const themeBtns = document.querySelectorAll<HTMLButtonElement>('[data-toggle-theme]');
  const fontBtns = document.querySelectorAll<HTMLButtonElement>('[data-cycle-font]');

  const applyTheme = (mode: 'light' | 'dark') => {
    html.dataset.theme = mode;
    themeBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(mode === 'dark'));
      const moon = btn.querySelector<HTMLElement>('[data-theme-icon-moon]');
      const sun = btn.querySelector<HTMLElement>('[data-theme-icon-sun]');
      if (moon) moon.hidden = mode === 'dark';
      if (sun) sun.hidden = mode !== 'dark';
    });
  };

  let curTheme: 'light' | 'dark' = 'light';
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') curTheme = saved;
  } catch {}
  applyTheme(curTheme);

  themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      curTheme = curTheme === 'dark' ? 'light' : 'dark';
      applyTheme(curTheme);
      try { localStorage.setItem(THEME_KEY, curTheme); } catch {}
    });
  });

  const sizes: Array<'md' | 'lg' | 'sm'> = ['md', 'lg', 'sm'];
  let curSize: 'md' | 'lg' | 'sm' = 'md';
  try {
    const savedSize = localStorage.getItem(FONT_KEY);
    if (savedSize === 'sm' || savedSize === 'md' || savedSize === 'lg') curSize = savedSize;
  } catch {}
  html.dataset.fontSize = curSize;

  fontBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = sizes[(sizes.indexOf(curSize) + 1) % sizes.length];
      curSize = next;
      html.dataset.fontSize = curSize;
      try { localStorage.setItem(FONT_KEY, curSize); } catch {}
    });
  });
}

function initScrollProgress(): void {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;
  const update = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 100;
    bar.style.width = `${pct.toFixed(1)}%`;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

function initAcademyProgressSync(): void {
  const manifestEl = document.getElementById('academy-manifest-data');
  if (!manifestEl) return;

  let manifest: CompactLessonRef[] = [];
  try {
    manifest = JSON.parse(manifestEl.textContent || '[]');
  } catch {}
  if (!Array.isArray(manifest) || manifest.length === 0) return;

  const rawBase = manifestEl.getAttribute('data-base-url') || '/';
  const baseUrl = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  const syncAll = () => {
    const state = loadAcademyProgress();
    const rec = computeCourseRecommendation(manifest, state);

    document.querySelectorAll<HTMLElement>('[data-read-summary]').forEach((el) => {
      el.textContent = `${toFaDigits(rec.completedCount)} از ${toFaDigits(rec.totalCount)} درس`;
    });

    document.querySelectorAll<HTMLElement>('[data-read-fill]').forEach((el) => {
      el.style.width = `${rec.percent}%`;
    });

    document.querySelectorAll<HTMLElement>('[data-read-progressbar]').forEach((el) => {
      el.setAttribute('aria-valuemax', String(rec.totalCount));
      el.setAttribute('aria-valuenow', String(rec.completedCount));
    });

    document.querySelectorAll<HTMLAnchorElement>('[data-header-continue-link]').forEach((a) => {
      if (rec.isAllComplete) {
        a.href = `${baseUrl}modules/part-5/`;
        a.textContent = 'مرور دوره';
      } else if (rec.hasProgress) {
        a.href = `${baseUrl}learn/${rec.targetLesson.chapterSlug}/${rec.targetLesson.lessonId}/`;
        a.textContent = `ادامه: درس ${rec.targetLesson.number}`;
      } else {
        a.href = `${baseUrl}learn/${rec.targetLesson.chapterSlug}/${rec.targetLesson.lessonId}/`;
        a.textContent = 'شروع درس‌ها';
      }
    });

    // Update individual sidebar lesson status dots
    document.querySelectorAll<HTMLElement>('[data-toc-lesson-dot]').forEach((dot) => {
      const key = dot.dataset.tocLessonDot ?? '';
      const st = getLessonStatus(state, key);
      dot.dataset.status = st;
      dot.title = getStatusMeta(st).label;
    });

    // Update sidebar chapter tallies
    document.querySelectorAll<HTMLElement>('[data-toc-chapter-tally]').forEach((tally) => {
      const slug = tally.dataset.tocChapterTally ?? '';
      const chLessons = manifest.filter((l) => l.chapterSlug === slug);
      const doneCount = chLessons.filter((l) => getLessonStatus(state, l.key) === 'completed').length;
      tally.textContent = doneCount > 0 ? `${toFaDigits(doneCount)}/${toFaDigits(chLessons.length)}` : '';
    });

    // Update active single-lesson top pill
    document.querySelectorAll<HTMLElement>('[data-active-lesson-pill]').forEach((pill) => {
      const key = pill.dataset.activeLessonPill ?? '';
      const st = getLessonStatus(state, key);
      const meta = getStatusMeta(st === 'not_started' ? 'in_progress' : st);
      pill.className = meta.pillClass;
      pill.textContent = meta.label;
    });

    // Update status pills in Module and Chapter overviews
    document.querySelectorAll<HTMLElement>('[data-lesson-status-pill]').forEach((pill) => {
      const key = pill.dataset.lessonStatusPill ?? '';
      const st = getLessonStatus(state, key);
      const meta = getStatusMeta(st);
      pill.className = meta.pillClass;
      pill.textContent = meta.label;
    });

    // Update Chapter Overview smart entry CTA
    document.querySelectorAll<HTMLElement>('[data-chapter-overview-keys]').forEach((article) => {
      try {
        const keys: string[] = JSON.parse(article.getAttribute('data-chapter-overview-keys') || '[]');
        const nextIncompleteKey = keys.find((k) => getLessonStatus(state, k) !== 'completed');
        const btn = article.querySelector<HTMLAnchorElement>('[data-chapter-entry-cta]');
        const lbl = article.querySelector<HTMLElement>('[data-chapter-entry-label]');
        if (btn && lbl && nextIncompleteKey) {
          const item = manifest.find((m) => m.key === nextIncompleteKey);
          if (item) {
            const anyDone = keys.some((k) => getLessonStatus(state, k) !== 'not_started');
            btn.href = `${baseUrl}learn/${item.chapterSlug}/${item.lessonId}/`;
            lbl.textContent = anyDone
              ? `ادامه فصل از درس ${item.number}: ${item.title}`
              : `شروع فصل با درس ${item.number}: ${item.title}`;
          }
        }
      } catch {}
    });

    // Update Module Summary progress panel
    document.querySelectorAll<HTMLElement>('[data-module-progress-panel]').forEach((panel) => {
      try {
        const keys: string[] = JSON.parse(panel.getAttribute('data-module-keys') || '[]');
        const total = keys.length;
        const done = keys.filter((k) => getLessonStatus(state, k) === 'completed').length;
        const pct = total > 0 ? Math.round((done / total) * 100) : 0;

        const txt = panel.querySelector<HTMLElement>('[data-mod-progress-text]');
        const fill = panel.querySelector<HTMLElement>('[data-mod-progress-fill]');
        const pill = panel.querySelector<HTMLElement>('[data-mod-status-pill]');
        const btn = panel.querySelector<HTMLAnchorElement>('[data-mod-resume-link]');
        const lbl = panel.querySelector<HTMLElement>('[data-mod-resume-label]');

        if (txt) txt.textContent = `${toFaDigits(done)} از ${toFaDigits(total)} درس تکمیل‌شده (${toFaDigits(pct)}٪)`;
        if (fill) fill.style.width = `${pct}%`;
        if (pill) {
          if (total > 0 && done === total) {
            pill.className = 'status-pill status-pill--success';
            pill.textContent = 'ماژول تکمیل شد';
          } else if (done > 0) {
            pill.className = 'status-pill status-pill--info';
            pill.textContent = 'در حال یادگیری';
          } else {
            pill.className = 'status-pill status-pill--neutral';
            pill.textContent = 'شروع‌نشده';
          }
        }
        const firstInc = keys.find((k) => getLessonStatus(state, k) !== 'completed') ?? keys[0];
        if (btn && lbl && firstInc) {
          const item = manifest.find((m) => m.key === firstInc);
          if (item) {
            btn.href = `${baseUrl}learn/${item.chapterSlug}/${item.lessonId}/`;
            lbl.textContent = done > 0 ? `ادامه ماژول از درس ${item.number}` : `شروع ماژول از درس ${item.number}`;
          }
        }
      } catch {}
    });
  };

  window.addEventListener('ai-lesson-reached-assessment', (e) => {
    const detail = (e as CustomEvent<{ lessonKey?: string }>).detail;
    if (detail?.lessonKey) {
      markLessonReadyForAssessment(detail.lessonKey);
    }
  });

  window.addEventListener(PROGRESS_EVENT, syncAll);
  window.addEventListener('storage', syncAll);
  syncAll();
}

function initCopyButtons(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyText ?? '';
      const target = document.getElementById(targetId);
      const text = target?.textContent ?? '';
      if (!text) return;
      const orig = btn.textContent ?? 'کپی';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.append(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        btn.textContent = 'کپی شد ✓';
      } catch {
        btn.textContent = 'متن را دستی کپی کنید';
      }
      setTimeout(() => { btn.textContent = orig; }, 1800);
    });
  });
}

function initSearchModal(): void {
  const modal = document.getElementById('search-modal');
  const dataEl = document.getElementById('global-search-data');
  const input = document.getElementById('global-search-input') as HTMLInputElement | null;
  const clearBtn = document.getElementById('global-search-clear');
  const hintEl = document.getElementById('global-search-hint');
  const resultsEl = document.getElementById('global-search-results');
  if (!modal || !dataEl || !input || !resultsEl) return;

  let index: SearchEntry[] = [];
  try {
    index = JSON.parse(dataEl.textContent || '[]');
  } catch {}

  const openModal = setupFocusTrap(modal, () => {});
  const closeModal = () => (modal as any).__closeModal?.();

  document.querySelectorAll<HTMLButtonElement>('[data-open-search]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn);
      input.focus();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-close-search]').forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openModal(document.activeElement as HTMLElement);
      input.focus();
    }
  });

  const renderResults = () => {
    const q = input.value.trim();
    resultsEl.textContent = '';
    if (q.length < 2) {
      if (hintEl) hintEl.textContent = 'برای شروع جستجو حداقل ۲ حرف وارد کنید (فارسی یا انگلیسی).';
      return;
    }

    const hits = index.filter((item) => matchesSearch(item.blob, q)).slice(0, 24);
    if (hintEl) {
      hintEl.textContent = hits.length > 0
        ? `${toFaDigits(hits.length)} نتیجه مرتبط پیدا شد (حداکثر ۲۴ مورد اول نمایش داده می‌شود).`
        : 'هیچ موردی با این عبارت پیدا نشد؛ عبارت کوتاه‌تری امتحان کنید.';
    }

    hits.forEach((hit) => {
      const a = document.createElement('a');
      a.href = hit.url;
      a.style.cssText = 'display:block; padding:12px 14px; border:1px solid var(--border-functional); border-radius:8px; text-decoration:none; background:var(--bg-paper); color:var(--ink-primary);';
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.style.fontSize = '0.8rem';
      badge.textContent = hit.kind;
      const title = document.createElement('div');
      title.style.cssText = 'font-weight:700; margin-top:6px;';
      title.textContent = hit.title;
      const sub = document.createElement('div');
      sub.style.cssText = 'font-size:0.875rem; color:var(--ink-secondary); margin-top:3px;';
      sub.textContent = hit.subtitle;
      a.append(badge, title, sub);
      a.addEventListener('click', closeModal);
      resultsEl.append(a);
    });
  };

  input.addEventListener('input', renderResults);
  clearBtn?.addEventListener('click', () => {
    input.value = '';
    renderResults();
    input.focus();
  });
}

function initDiagramZoom(): void {
  const modal = document.getElementById('diagram-zoom-modal');
  const stage = document.getElementById('diagram-zoom-stage');
  const titleEl = document.getElementById('diagram-zoom-title');
  const levelEl = document.getElementById('zoom-level-label');
  const inBtn = document.getElementById('zoom-in-btn');
  const outBtn = document.getElementById('zoom-out-btn');
  const resetBtn = document.getElementById('zoom-reset-btn');
  const closeBtn = document.getElementById('zoom-close-btn');
  if (!modal || !stage) return;

  const openModal = setupFocusTrap(modal, () => {});
  const closeModal = () => (modal as any).__closeModal?.();
  let scale = 1;

  const applyScale = () => {
    stage.style.transform = `scale(${scale})`;
    if (levelEl) levelEl.textContent = `${toFaDigits(Math.round(scale * 100))}٪`;
  };

  document.querySelectorAll<HTMLButtonElement>('[data-zoom-diagram]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.zoomDiagram ?? '';
      const fig = btn.closest('figure');
      const figTitle = fig?.querySelector('strong')?.textContent ?? 'نمای بزرگ نمودار';
      const svgSource = fig?.querySelector(`[data-diagram-svg="${id}"] svg`);
      if (!svgSource) return;
      stage.textContent = '';
      const clone = svgSource.cloneNode(true) as SVGElement;
      clone.style.maxWidth = '100%';
      clone.style.minWidth = '640px';
      stage.append(clone);
      if (titleEl) titleEl.textContent = figTitle;
      scale = 1;
      applyScale();
      openModal(btn);
    });
  });

  inBtn?.addEventListener('click', () => { scale = Math.min(1.8, +(scale + 0.2).toFixed(1)); applyScale(); });
  outBtn?.addEventListener('click', () => { scale = Math.max(0.8, +(scale - 0.2).toFixed(1)); applyScale(); });
  resetBtn?.addEventListener('click', () => { scale = 1; applyScale(); });
  closeBtn?.addEventListener('click', closeModal);
}

function initMobileDrawer(): void {
  const drawer = document.getElementById('mobile-toc-drawer');
  const openBtn = document.querySelector<HTMLButtonElement>('[data-open-drawer]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-close-drawer]');
  if (!drawer || !openBtn) return;

  const openModal = setupFocusTrap(drawer, () => {
    openBtn.setAttribute('aria-expanded', 'false');
  });
  const closeModal = () => {
    (drawer as any).__closeModal?.();
  };

  openBtn.addEventListener('click', () => {
    openBtn.setAttribute('aria-expanded', 'true');
    openModal(openBtn);
  });
  closeBtn?.addEventListener('click', closeModal);
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeModal));
}

function initGlideNavigation(): void {
  const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reducedMotion) return;

  const attachGlide = (container: HTMLElement, itemSelector: string, pillClass: string) => {
    const items = Array.from(container.querySelectorAll<HTMLElement>(itemSelector));
    if (items.length < 2) return;
    const pill = document.createElement('span');
    pill.className = pillClass;
    pill.setAttribute('aria-hidden', 'true');
    container.prepend(pill);

    const place = (target: HTMLElement | null) => {
      if (!target) {
        pill.style.opacity = '0';
        return;
      }
      pill.style.width = `${target.offsetWidth}px`;
      pill.style.height = `${target.offsetHeight}px`;
      pill.style.transform = `translate3d(${target.offsetLeft}px, ${target.offsetTop}px, 0)`;
      pill.style.opacity = '1';
    };

    items.forEach((el) => {
      el.addEventListener('pointerenter', () => place(el));
      el.addEventListener('focusin', () => place(el));
    });
    container.addEventListener('pointerleave', () => place(null));
    container.addEventListener('focusout', (e) => {
      if (!container.contains(e.relatedTarget as Node | null)) place(null);
    });
  };

  document.querySelectorAll<HTMLElement>('.toc-group-list').forEach((list) => {
    attachGlide(list, '.toc-link', 'toc-glide-pill');
  });
}

function initShell(): void {
  initThemeAndFont();
  initScrollProgress();
  initAcademyProgressSync();
  initCopyButtons();
  initSearchModal();
  initDiagramZoom();
  initMobileDrawer();
  initGlideNavigation();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initShell);
} else {
  initShell();
}
