import { toFaDigits } from '../utils/paths';

function initDiagramSteppers(): void {
  document.querySelectorAll<HTMLElement>('[data-diagram-box]').forEach((box) => {
    const svg = box.querySelector<SVGSVGElement>('[data-diagram-svg] svg');
    const controls = box.querySelector<HTMLElement>('[data-diag-controls]');
    const readout = box.querySelector<HTMLElement>('[data-diag-readout]');
    const stepsJson = box.dataset.diagSteps;
    if (!svg || !controls || !readout || !stepsJson) return;

    let steps: string[] = [];
    try {
      steps = JSON.parse(stepsJson);
    } catch {}
    if (!Array.isArray(steps) || steps.length === 0) return;

    const groups = Array.from(svg.querySelectorAll<SVGGElement>('[data-diag-step]'));
    if (groups.length === 0) return;

    let activeStep: number = -1; // -1 = full overview

    const renderState = () => {
      groups.forEach((g) => {
        const idx = Number(g.dataset.diagStep ?? '-1');
        const isAll = activeStep === -1;
        const isMatch = idx === activeStep;
        g.classList.toggle('is-active-step', isMatch);
        g.classList.toggle('is-dimmed-step', !isAll && !isMatch);
      });

      controls.querySelectorAll<HTMLButtonElement>('[data-diag-btn]').forEach((btn) => {
        const val = Number(btn.dataset.diagBtn ?? '-1');
        const on = val === activeStep;
        btn.classList.toggle('btn-primary', on);
        btn.setAttribute('aria-pressed', String(on));
      });

      if (activeStep === -1) {
        readout.textContent = 'نمای کلی: روی هر گام بزن تا بخش فعال داخل نمودار روشن بشه و نقششو ببینی.';
      } else {
        const cleanStep = (steps[activeStep] ?? '').replace(/^[۰-۹0-9]+\.\s*/, '');
        readout.textContent = `گام ${toFaDigits(activeStep + 1)} از ${toFaDigits(steps.length)}: ${cleanStep}`;
      }
    };

    controls.textContent = '';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'filter-pill btn-primary';
    allBtn.dataset.diagBtn = '-1';
    allBtn.textContent = 'نمای کلی';
    allBtn.addEventListener('click', () => {
      activeStep = -1;
      renderState();
    });
    controls.append(allBtn);

    steps.forEach((_, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'filter-pill';
      b.dataset.diagBtn = String(idx);
      b.textContent = `گام ${toFaDigits(idx + 1)}`;
      b.addEventListener('click', () => {
        activeStep = idx;
        renderState();
      });
      controls.append(b);
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-sm btn-soft';
    nextBtn.textContent = 'گام بعدی ←';
    nextBtn.style.marginInlineStart = 'auto';
    nextBtn.addEventListener('click', () => {
      activeStep = activeStep + 1 >= steps.length ? 0 : activeStep + 1;
      renderState();
    });
    controls.append(nextBtn);

    groups.forEach((g) => {
      const idx = Number(g.dataset.diagStep ?? '-1');
      if (idx >= 0 && idx < steps.length) {
        g.style.cursor = 'pointer';
        g.addEventListener('click', () => {
          activeStep = activeStep === idx ? -1 : idx;
          renderState();
        });
      }
    });

    renderState();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDiagramSteppers);
} else {
  initDiagramSteppers();
}
