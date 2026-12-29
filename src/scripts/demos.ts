import { DEMO_BUILDERS_PART_1, type DemoContext } from './demos-part1';
import { DEMO_BUILDERS_PART_2 } from './demos-part2';

const ALL_DEMOS: Record<string, (ctx: DemoContext) => void> = {
  ...DEMO_BUILDERS_PART_1,
  ...DEMO_BUILDERS_PART_2,
};

function initDemos(): void {
  document.querySelectorAll<HTMLElement>('[data-demo-root]').forEach((root) => {
    const id = root.dataset.demoRoot;
    if (!id || !ALL_DEMOS[id]) return;

    const controls = root.querySelector<HTMLElement>(`[data-demo-controls="${id}"]`);
    const stage = root.querySelector<HTMLElement>(`[data-demo-stage="${id}"]`);
    const why = root.querySelector<HTMLElement>(`[data-demo-why="${id}"]`);
    const resetBtn = root.querySelector<HTMLButtonElement>(`[data-demo-reset="${id}"]`);

    if (!controls || !stage || !why) return;

    ALL_DEMOS[id]({ controls, stage, why, resetBtn });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDemos);
} else {
  initDemos();
}
