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
const PROGRESS_KEY = 'ai-info-read-chapters-v1';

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

function initLocalReadProgress(): void {
  const readSet = new Set<string>();
  try {
    const parsed = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
    if (Array.isArray(parsed)) parsed.forEach((s) => typeof s === 'string' && readSet.add(s));
  } catch {}

  const syncUI = () => {
    const total = 19;
    const count = readSet.size;
    document.querySelectorAll<HTMLElement>('[data-read-summary]').forEach((el) => {
      el.textContent = `${toFaDigits(count)} از ${toFaDigits(total)} فصل`;
    });
    document.querySelectorAll<HTMLElement>('[data-read-fill]').forEach((el) => {
      el.style.width = `${Math.round((count / total) * 100)}%`;
    });
    document.querySelectorAll<HTMLElement>('[data-read-progressbar]').forEach((el) => {
      el.setAttribute('aria-valuenow', String(count));
    });
    document.querySelectorAll<HTMLElement>('[data-done-badge]').forEach((badge) => {
      const slug = badge.dataset.doneBadge ?? '';
      badge.hidden = !readSet.has(slug);
    });
    document.querySelectorAll<HTMLButtonElement>('[data-mark-read]').forEach((btn) => {
      const slug = btn.dataset.markRead ?? '';
      const isDone = readSet.has(slug);
      btn.setAttribute('aria-pressed', String(isDone));
      btn.classList.toggle('btn-soft', isDone);
      const label = btn.querySelector<HTMLElement>('[data-mark-label]');
      if (label) label.textContent = isDone ? 'به‌عنوان مطالعه‌شده علامت خورد ✓' : 'علامت‌گذاری پایان مطالعه این فصل';
    });
  };

  document.querySelectorAll<HTMLButtonElement>('[data-mark-read]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.dataset.markRead ?? '';
      if (!slug) return;
      if (readSet.has(slug)) readSet.delete(slug);
      else readSet.add(slug);
      try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(Array.from(readSet))); } catch {}
      syncUI();
    });
  });

  syncUI();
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

function initQuizzes(): void {
  document.querySelectorAll<HTMLElement>('[data-quiz-item]').forEach((item) => {
    const answerIdx = Number(item.dataset.answerIndex ?? '0');
    const explanation = item.dataset.explanation ?? '';
    const feedback = item.querySelector<HTMLElement>('[data-quiz-feedback]');
    const btns = Array.from(item.querySelectorAll<HTMLButtonElement>('[data-quiz-opt]'));

    btns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        btns.forEach((b, i) => {
          b.classList.remove('is-correct', 'is-wrong');
          if (i === answerIdx) b.classList.add('is-correct');
          else if (i === idx) b.classList.add('is-wrong');
        });
        if (feedback) {
          feedback.hidden = false;
          feedback.textContent = `${idx === answerIdx ? 'درست است! ' : 'دقت کنید: '}${explanation}`;
        }
      });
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

function initShell(): void {
  initThemeAndFont();
  initScrollProgress();
  initLocalReadProgress();
  initCopyButtons();
  initQuizzes();
  initSearchModal();
  initDiagramZoom();
  initMobileDrawer();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initShell);
} else {
  initShell();
}
