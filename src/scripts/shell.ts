import { matchesSearch } from '../utils/normalize-fa';
import { toFaDigits } from '../utils/paths';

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
      try {
        localStorage.setItem(THEME_KEY, curTheme);
      } catch {}
    });
  });

  const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];
  let curSize: 'sm' | 'md' | 'lg' = 'md';
  try {
    const savedFont = localStorage.getItem(FONT_KEY);
    if (savedFont === 'sm' || savedFont === 'md' || savedFont === 'lg') curSize = savedFont;
  } catch {}
  html.dataset.fontSize = curSize;

  fontBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextIdx = (sizes.indexOf(curSize) + 1) % sizes.length;
      curSize = sizes[nextIdx];
      html.dataset.fontSize = curSize;
      try {
        localStorage.setItem(FONT_KEY, curSize);
      } catch {}
    });
  });
}

function initScrollProgress(): void {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;

  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    bar.style.width = `${pct.toFixed(1)}%`;
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initScrollSpy(): void {
  const chapterEls = Array.from(document.querySelectorAll<HTMLElement>('[data-spy-chapter]'));
  const lessonEls = Array.from(document.querySelectorAll<HTMLElement>('[data-spy-lesson]'));
  if (chapterEls.length === 0) return;

  let activeChapterId = chapterEls[0].id;
  let activeLessonId = lessonEls[0]?.id ?? '';

  const applyActive = () => {
    document.querySelectorAll<HTMLAnchorElement>('[data-toc-chapter-link]').forEach((a) => {
      const isCur = a.dataset.tocChapterLink === activeChapterId;
      a.classList.toggle('is-active', isCur);
      if (isCur) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });

    document.querySelectorAll<HTMLAnchorElement>('[data-toc-lesson-link]').forEach((a) => {
      const isCur = a.dataset.tocLessonLink === activeLessonId;
      a.classList.toggle('is-active', isCur);
    });

    // Accordion inside desktop sidebar so only the active chapter stays open and in view
    const sidebar = document.querySelector<HTMLElement>('.doc-sidebar [data-toc-root="sidebar"]');
    if (sidebar) {
      let activeLink: HTMLElement | null = null;
      sidebar.querySelectorAll<HTMLElement>('[data-toc-item]').forEach((item) => {
        const isCur = item.dataset.tocItem === activeChapterId;
        const btn = item.querySelector<HTMLButtonElement>('[data-toc-toggle]');
        const listId = btn?.dataset.tocToggle;
        const list = listId ? document.getElementById(listId) : null;
        if (btn && list) {
          list.hidden = !isCur;
          btn.setAttribute('aria-expanded', String(isCur));
        }
        if (isCur) {
          activeLink = item.querySelector<HTMLElement>('.toc-chapter-link');
        }
      });
      if (activeLink) {
        const targetEl = activeLink as HTMLElement;
        const containerRect = sidebar.getBoundingClientRect();
        const elRect = targetEl.getBoundingClientRect();
        const offsetInSidebar = elRect.top - containerRect.top;
        if (offsetInSidebar < 32 || elRect.bottom > containerRect.bottom - 32) {
          sidebar.scrollTop += offsetInSidebar - Math.round(sidebar.clientHeight * 0.25);
        }
      }
    }
  };

  document.querySelectorAll<HTMLButtonElement>('[data-toc-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const listId = btn.dataset.tocToggle;
      const list = listId ? document.getElementById(listId) : null;
      if (!list) return;
      const nextOpen = list.hidden;
      list.hidden = !nextOpen;
      btn.setAttribute('aria-expanded', String(nextOpen));
    });
  });

  const chapterObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) {
        activeChapterId = (visible[0].target as HTMLElement).id;
        applyActive();
      }
    },
    { rootMargin: '-80px 0px -65% 0px', threshold: 0 }
  );

  const lessonObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) {
        const el = visible[0].target as HTMLElement;
        activeLessonId = el.id;
        const parentCh = el.closest<HTMLElement>('[data-spy-chapter]');
        if (parentCh) activeChapterId = parentCh.id;
        applyActive();
      }
    },
    { rootMargin: '-90px 0px -70% 0px', threshold: 0 }
  );

  chapterEls.forEach((el) => chapterObserver.observe(el));
  lessonEls.forEach((el) => lessonObserver.observe(el));
  applyActive();
}

function initCopyButtons(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyText;
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (!target) return;
      const text = target.textContent || '';
      const original = btn.innerHTML;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'کپی شد ✓';
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        btn.textContent = 'کپی شد ✓';
      }
      window.setTimeout(() => {
        btn.innerHTML = original;
      }, 1800);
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

  if (!modal || !dataEl || !input || !resultsEl || !hintEl) return;

  const entries: SearchEntry[] = JSON.parse(dataEl.textContent || '[]');
  const openModal = setupFocusTrap(modal, () => {});

  const render = () => {
    const q = input.value.trim();
    if (q.length < 2) {
      resultsEl.innerHTML = '';
      hintEl.textContent = 'حداقل ۲ حرف بنویس یا Esc رو بزن تا بسته بشه.';
      return;
    }

    const matched = entries.filter((e) => matchesSearch(`${e.title} ${e.subtitle} ${e.blob}`, q));
    hintEl.textContent = `${toFaDigits(matched.length)} مورد پیدا شد (حداکثر ۲۴ تای اول نشون داده میشه).`;

    resultsEl.innerHTML = '';
    matched.slice(0, 24).forEach((item) => {
      const a = document.createElement('a');
      a.href = item.url;
      a.className = 'search-result-item';
      const badge = document.createElement('span');
      badge.className = 'badge badge-level-start';
      badge.style.fontSize = '0.78rem';
      badge.textContent = item.kind;
      const title = document.createElement('strong');
      title.style.display = 'block';
      title.style.marginTop = '4px';
      title.textContent = item.title;
      const sub = document.createElement('small');
      sub.style.display = 'block';
      sub.textContent = item.subtitle;
      a.append(badge, title, sub);
      a.addEventListener('click', () => {
        (modal as any).__closeModal?.();
      });
      resultsEl.appendChild(a);
    });
  };

  document.querySelectorAll<HTMLElement>('[data-open-search]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn);
      requestAnimationFrame(() => input.focus());
    });
  });

  document.querySelectorAll<HTMLElement>('[data-close-search]').forEach((btn) => {
    btn.addEventListener('click', () => (modal as any).__closeModal?.());
  });

  input.addEventListener('input', render);
  clearBtn?.addEventListener('click', () => {
    input.value = '';
    render();
    input.focus();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.hidden) {
        openModal();
        requestAnimationFrame(() => input.focus());
      } else {
        (modal as any).__closeModal?.();
      }
    }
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

  if (!modal || !stage || !titleEl || !levelEl) return;

  const openModal = setupFocusTrap(modal, () => {});
  let scale = 1;

  const updateZoom = () => {
    stage.style.transform = `scale(${scale})`;
    levelEl.textContent = `${toFaDigits(Math.round(scale * 100))}٪`;
  };

  document.querySelectorAll<HTMLButtonElement>('[data-zoom-diagram]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.zoomDiagram;
      const src = id ? document.querySelector(`[data-diagram-svg="${id}"] svg`) : null;
      if (!src) return;
      stage.innerHTML = '';
      const clone = src.cloneNode(true) as SVGElement;
      clone.style.width = '100%';
      clone.style.height = 'auto';
      clone.style.minWidth = '640px';
      stage.appendChild(clone);
      titleEl.textContent = btn.getAttribute('aria-label')?.replace('بزرگ‌نمایی نمودار ', '') || 'نمای بزرگ نمودار';
      scale = 1;
      updateZoom();
      openModal(btn);
    });
  });

  inBtn?.addEventListener('click', () => {
    scale = Math.min(2, +(scale + 0.25).toFixed(2));
    updateZoom();
  });
  outBtn?.addEventListener('click', () => {
    scale = Math.max(0.75, +(scale - 0.25).toFixed(2));
    updateZoom();
  });
  resetBtn?.addEventListener('click', () => {
    scale = 1;
    updateZoom();
  });
  closeBtn?.addEventListener('click', () => (modal as any).__closeModal?.());
}

function initMobileDrawer(): void {
  const drawer = document.getElementById('mobile-toc-drawer');
  if (!drawer) return;
  const triggers = document.querySelectorAll<HTMLElement>('[data-open-drawer]');
  const openDrawer = setupFocusTrap(drawer, () => {
    triggers.forEach((t) => t.setAttribute('aria-expanded', 'false'));
  });

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.setAttribute('aria-expanded', 'true');
      openDrawer(btn);
    });
  });

  drawer.querySelectorAll<HTMLElement>('[data-close-drawer], a[href^="#"]').forEach((el) => {
    el.addEventListener('click', () => (drawer as any).__closeModal?.());
  });
}

function init(): void {
  initThemeAndFont();
  initScrollProgress();
  initScrollSpy();
  initCopyButtons();
  initSearchModal();
  initDiagramZoom();
  initMobileDrawer();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
