import { matchesSearch } from '../utils/normalize-fa';
import { toFaDigits } from '../utils/paths';

function initResourceExplorers(): void {
  document.querySelectorAll<HTMLElement>('[data-resource-explorer]').forEach((root) => {
    const searchInput = root.querySelector<HTMLInputElement>('[data-res-search]');
    const resetBtn = root.querySelector<HTMLButtonElement>('[data-res-reset]');
    const statusEl = root.querySelector<HTMLElement>('[data-res-status]');
    const emptyEl = root.querySelector<HTMLElement>('[data-res-empty]');
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-res-card]'));
    const sourceBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-source]'));
    const funcBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-func]'));

    let activeSource = 'ALL';
    let activeFunc = 'ALL';
    let query = '';

    const applyFilters = () => {
      let visibleCount = 0;
      let visibleClickable = 0;

      cards.forEach((card) => {
        const src = card.dataset.source ?? '';
        const fn = card.dataset.func ?? '';
        const blob = card.dataset.searchBlob ?? '';
        const hasUrl = card.dataset.hasUrl === 'true';

        const okSource = activeSource === 'ALL' || src === activeSource;
        const okFunc = activeFunc === 'ALL' || fn === activeFunc;
        const okSearch = matchesSearch(blob, query);

        const match = okSource && okFunc && okSearch;
        card.hidden = !match;
        if (match) {
          visibleCount += 1;
          if (hasUrl) visibleClickable += 1;
        }
      });

      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }

      if (statusEl) {
        statusEl.textContent = `نمایش ${toFaDigits(visibleCount)} از ${toFaDigits(cards.length)} منبع · ${toFaDigits(visibleClickable)} لینک عمومی قابل کلیک`;
      }

      sourceBtns.forEach((btn) => {
        const isOn = (btn.dataset.filterSource ?? '') === activeSource;
        btn.setAttribute('aria-pressed', String(isOn));
        btn.classList.toggle('btn-soft', isOn);
      });

      funcBtns.forEach((btn) => {
        const isOn = (btn.dataset.filterFunc ?? '') === activeFunc;
        btn.setAttribute('aria-pressed', String(isOn));
        btn.classList.toggle('btn-soft', isOn);
      });
    };

    searchInput?.addEventListener('input', () => {
      query = searchInput.value;
      applyFilters();
    });

    sourceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSource = btn.dataset.filterSource ?? 'ALL';
        applyFilters();
      });
    });

    funcBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFunc = btn.dataset.filterFunc ?? 'ALL';
        applyFilters();
      });
    });

    resetBtn?.addEventListener('click', () => {
      activeSource = 'ALL';
      activeFunc = 'ALL';
      query = '';
      if (searchInput) searchInput.value = '';
      applyFilters();
      searchInput?.focus();
    });

    applyFilters();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initResourceExplorers);
} else {
  initResourceExplorers();
}
