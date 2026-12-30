import { el, makeBtn, setWhy, type DemoContext } from './demos-part1';

export const DEMO_BUILDERS_PART_2: Record<string, (ctx: DemoContext) => void> = {
  'demo-11': (ctx) => {
    let showDiff = true;
    let decision: 'pending' | 'changes' | 'merged' = 'pending';
    const render = () => {
      ctx.controls.textContent = '';
      ctx.controls.append(
        makeBtn(showDiff ? 'بستن پنل Diff' : 'نمایش Diff دو خطی', showDiff, () => { showDiff = !showDiff; render(); }),
        makeBtn('نتیجه PR: نیاز به اصلاح ↺', decision === 'changes', () => { decision = 'changes'; render(); }),
        makeBtn('نتیجه PR: تأیید و Merge ✓', decision === 'merged', () => { decision = 'merged'; render(); }),
      );
      ctx.stage.textContent = '';
      const branches = el('div', { style: 'display:grid; gap:8px;' },
        el('div', { style: 'padding:10px 12px; border-radius:10px; border:1px solid var(--border-strong); background:var(--bg-inset); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;' },
          el('div', {}, el('strong', {}, 'شاخه main: '),
            decision === 'merged' ? 'Commitهای قبلی + ادغام تغییر تاییدشده "Improve card spacing"' : 'نسخه پایدار بدون دستکاری'),
          el('span', { class: decision === 'merged' ? 'status-pill status-pill--success' : 'status-pill status-pill--info' },
            decision === 'merged' ? 'ادغام شد (Merged)' : 'پایدار و محافظت‌شده')),
        el('div', { style: 'padding:10px 12px; border-radius:10px; border:1px solid var(--accent-forest); background:var(--accent-mint); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;' },
          el('div', {}, el('strong', {}, 'شاخه کاری fix/dashboard-ui: '),
            decision === 'changes' ? 'برگشت به شاخه برای اصلاح فاصله در موبایل ۳۹۰px' : decision === 'merged' ? 'ادغام در main انجام شد' : 'PR شماره #۱۲ باز و آماده بازبینی است'),
          el('span', { class: decision === 'changes' ? 'status-pill status-pill--warn' : decision === 'merged' ? 'status-pill status-pill--success' : 'status-pill status-pill--info' },
            decision === 'changes' ? 'نیازمند اصلاح' : decision === 'merged' ? 'بسته و ادغام‌شده' : 'در انتظار بازبینی PR #12')),
      );
      ctx.stage.append(branches);
      if (showDiff) {
        const tbl = el('table', { class: 'diff-table', style: 'margin-top:10px;' });
        tbl.append(
          el('tr', { class: 'diff-row-del' }, el('td', { style: 'width:32px; opacity:0.75;' }, '- ۱۲'), el('td', {}, '.dashboard-grid { gap: 8px; }')),
          el('tr', { class: 'diff-row-add' }, el('td', { style: 'width:32px; opacity:0.75;' }, '+ ۱۲'), el('td', {}, '.dashboard-grid { gap: 24px; }')),
        );
        ctx.stage.append(
          el('div', { style: 'margin-top:10px;' },
            el('div', { class: 'meta-text', style: 'font-size:0.82rem; margin-bottom:4px; font-weight:700;' }, 'تفاوت ۲ خطی فایل src/styles/cards.css (DiffTable):'),
            tbl,
          ),
        );
      }
      if (decision === 'pending') {
        setWhy(ctx, 'ناظر در Pull Request تفاوت دو خطی را می‌بیند و قبل از ورود به شاخه اصلی بررسی می‌کند.');
      } else if (decision === 'changes') {
        setWhy(ctx, 'اگر ایرادی باشد، PR رد یا برگشت می‌خورد تا اصلاح روی همان شاخه کاری انجام شود و main سالم بماند.');
      } else {
        setWhy(ctx, 'تنها پس از تأیید معیار پذیرش، PR در main ادغام (Merge) می‌شود.');
      }
    };
    ctx.resetBtn?.addEventListener('click', () => { showDiff = true; decision = 'pending'; render(); });
    render();
  },

  'demo-12': (ctx) => {
    const states = {
      preview: {
        label: 'Push شاخه ← Preview',
        badge: 'وضعیت: Preview Ready',
        cls: 'callout callout-success',
        url: 'https://pr-12-factory-demo.example/',
        log: 'Build succeeded in 18s · Preview deployment created for branch fix/dashboard-ui.',
        why: 'Push روی شاخه کاری یک نسخه آزمایشی مجزا می‌سازد تا ناظر پیش از انتشار عمومی آن را آزمایش کند.',
      },
      production: {
        label: 'Merge در main ← Production',
        badge: 'وضعیت: Production Live',
        cls: 'callout callout-success',
        url: 'https://factory-demo.example/',
        log: 'Build succeeded in 19s · Production alias updated from main.',
        why: 'ادغام تأییدشده در main نسخه رسمی سایت را به‌روز می‌کند (بر اساس تنظیم پیش‌فرض اتصال Git).',
      },
      failed: {
        label: 'نمونه شکست Build',
        badge: 'وضعیت: Build Failed',
        cls: 'callout callout-danger',
        url: 'تغییر جدید منتشر نشد (نسخه سالم قبلی سر جایش ماند)',
        log: 'ERROR in src/pages/orders.tsx: Cannot find module "./FilterBar". Exit code 1.',
        why: 'وقتی Build در سرور خطا دهد، استقرار متوقف می‌شود و با خواندن خط آخر لاگ، علت دقیق فایل گمشده را می‌فهمیم.',
      },
    } as const;
    type Key = keyof typeof states;
    let cur: Key = 'preview';
    const render = () => {
      ctx.controls.textContent = '';
      (Object.keys(states) as Key[]).forEach((k) => ctx.controls.append(makeBtn(states[k].label, cur === k, () => { cur = k; render(); })));
      const s = states[cur];
      ctx.stage.textContent = '';
      const pillCls = cur === 'failed' ? 'status-pill status-pill--error' : cur === 'preview' ? 'status-pill status-pill--info' : 'status-pill status-pill--success';
      ctx.stage.append(
        el('div', { class: s.cls, style: 'padding:12px;' },
          el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;' },
            el('strong', {}, s.badge),
            el('span', { class: pillCls }, cur === 'failed' ? 'متوقف با خطا' : cur === 'preview' ? 'محیط Preview مجزا' : 'نسخه زنده Production'),
          ),
          el('p', { style: 'margin-top:6px;' }, 'آدرس خروجی: ', el('bdi', { dir: 'ltr' }, s.url)),
        ),
        el('div', { class: 'code-panel', style: 'margin-top:10px;' },
          el('div', { class: 'code-panel-bar' }, el('span', {}, 'Build Log نمونه')),
          el('pre', {}, s.log),
        ),
      );
      setWhy(ctx, s.why);
    };
    ctx.resetBtn?.addEventListener('click', () => { cur = 'preview'; render(); });
    render();
  },

  'demo-13': (ctx) => {
    const items = {
      '200': { label: 'موفق (200)', json: '{\n  "ok": true,\n  "orderId": "ORD-4021",\n  "qtyBags": 120\n}', fix: 'داده معتبر دریافت شد و کارت سفارش به‌روز می‌شود.', why: 'کد ۲۰۰ یعنی ارتباط، کلید، مجوز و رکورد هر چهار مورد درست بوده‌اند.' },
      '401': { label: 'کلید نامعتبر (401)', json: '{\n  "ok": false,\n  "error": "INVALID_API_KEY"\n}', fix: 'کلید محرمانه در تنظیمات امن سرور یا وضعیت لاگین کاربر را بررسی کنید (کلید را در کد مرورگر نگذارید).', why: 'سرور هویت درخواست یا اعتبار کلید سمت سرور را تایید نکرد.' },
      '404': { label: 'سفارش یافت نشد (404)', json: '{\n  "ok": false,\n  "error": "ORDER_NOT_FOUND"\n}', fix: 'شناسه سفارش یا مسیر Endpoint را چک و پیام خالی محترمانه نشان دهید.', why: 'سرور در دسترس است اما سفارش یا نشانی درخواستی وجود ندارد.' },
      '429': { label: 'سهمیه تمام شد (429)', json: '{\n  "ok": false,\n  "error": "RATE_LIMIT_EXCEEDED",\n  "retryAfterSeconds": 30\n}', fix: 'درخواست‌های پیاپی را محدود کنید و سقف مصرف سرویس را در پنل ببینید.', why: 'تعداد درخواست در بازه کوتاه از سقف مجاز API فراتر رفته است.' },
    } as const;
    type Code = keyof typeof items;
    let code: Code = '200';
    const render = () => {
      ctx.controls.textContent = '';
      (Object.keys(items) as Code[]).forEach((k) => ctx.controls.append(makeBtn(items[k].label, code === k, () => { code = k; render(); })));
      const it = items[code];
      ctx.stage.textContent = '';
      ctx.stage.append(
        el('div', { style: 'display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:8px;' },
          el('strong', {}, 'وضعیت پاسخ شبیه‌سازی‌شده:'),
          el('span', { class: code === '200' ? 'status-pill status-pill--success' : code === '429' ? 'status-pill status-pill--warn' : 'status-pill status-pill--error' }, `HTTP ${code}`),
        ),
        el('div', { class: 'code-panel' },
          el('div', { class: 'code-panel-bar' }, el('span', {}, `HTTP Status: ${code} (پاسخ شبیه‌سازی‌شده)`)),
          el('pre', {}, it.json),
        ),
        el('p', { style: 'margin-top:10px;' }, el('strong', {}, 'راه‌حل این وضعیت: '), it.fix),
      );
      setWhy(ctx, it.why);
    };
    ctx.resetBtn?.addEventListener('click', () => { code = '200'; render(); });
    render();
  },

  'demo-14': (ctx) => {
    const initialRows = [
      { id: 'ORD-4021', custId: 'CUST-01', custName: 'نانوایی سنگکی نمونه شرق', product: 'آرد سبوس‌دار (۱۲۰ کیسه)', status: 'تأییدشده' },
      { id: 'ORD-4022', custId: 'CUST-02', custName: 'کارگاه شیرینی بهار (نمونه)', product: 'آرد نول (۸۵ کیسه)', status: 'در حال بسته‌بندی' },
    ];
    let rows = initialRows.map((r) => ({ ...r }));
    let fkStrict = true;
    const render = () => {
      ctx.controls.textContent = '';
      ctx.controls.append(
        makeBtn('Create: افزودن سفارش نمونه جدید', false, () => {
          if (rows.length < 4) {
            rows.push({ id: `ORD-402${rows.length + 1}`, custId: 'CUST-03', custName: 'پخش البرز (نمونه)', product: 'آرد ستاره (۵۰ کیسه)', status: 'ثبت جدید' });
          }
          render();
          setWhy(ctx, 'عملیات Create یک ردیف تازه با کلید اصلی یکتا و مشتری معتبر CUST-03 به جدول orders اضافه کرد.');
        }),
        makeBtn('Update: تغییر وضعیت آخرین ردیف', false, () => {
          const last = rows[rows.length - 1];
          if (last) last.status = 'ارسال‌شده';
          render();
          setWhy(ctx, 'عملیات Update فقط ستون status ردیف انتخاب‌شده را بدون دست زدن به بقیه جدول تغییر داد.');
        }),
        makeBtn(fkStrict ? 'حالت فعلی: با Foreign Key ✓' : 'حالت فعلی: بدون ارتباط (خطا‌پذیر)', fkStrict, () => {
          fkStrict = !fkStrict;
          render();
          setWhy(ctx, fkStrict ? 'با Foreign Key، دیتابیس اجازه ثبت مشتری جعلی یا متناقض نمی‌دهد.' : 'در جدول بدون ارتباط، هر کس می‌تواند نام مشتری را با غلط املایی متفاوت بنویسد و آمار خراب شود.');
        }),
      );
      ctx.stage.textContent = '';
      const table = el('table', { class: 'data-table' },
        el('thead', {}, el('tr', {}, el('th', {}, 'شناسه (PK)'), el('th', {}, fkStrict ? 'کلید مشتری (FK)' : 'نام آزاد (بدون FK)'), el('th', {}, 'محصول نمونه'), el('th', {}, 'وضعیت'))),
      );
      const tbody = el('tbody');
      rows.forEach((r) => {
        tbody.append(el('tr', {},
          el('td', {}, r.id),
          el('td', {}, fkStrict ? `${r.custId} · ${r.custName}` : `${r.custName} (نام تایپ‌شده آزاد)`),
          el('td', {}, r.product),
          el('td', {}, r.status),
        ));
      });
      if (!fkStrict) {
        tbody.append(el('tr', { style: 'background:var(--status-error-bg);' },
          el('td', {}, 'ORD-9900'),
          el('td', {}, 'نانوای سنگگ شرق!! (ناسازگار)'),
          el('td', {}, 'آرد نمونه'),
          el('td', {}, 'داده متناقض'),
        ));
      }
      table.append(tbody);
      ctx.stage.append(el('div', { class: 'data-table-wrap' }, table));
    };
    ctx.resetBtn?.addEventListener('click', () => { rows = initialRows.map((r) => ({ ...r })); fkStrict = true; render(); setWhy(ctx, 'جدول نمونه بازگردانی شد.'); });
    render();
    setWhy(ctx, 'کلید خارجی (Foreign Key) هر سفارش را به یک رکورد معتبر در جدول customers متصل نگه می‌دارد.');
  },

  'demo-15': (ctx) => {
    const allRows = [
      { id: 'ORD-4021', owner: 'user-a', customer: 'نانوایی سنگکی نمونه شرق', amount: '۲۴۰ میلیون ریال (نمونه)' },
      { id: 'ORD-4022', owner: 'user-b', customer: 'کارگاه شیرینی بهار (نمونه)', amount: '۱۹۵ میلیون ریال (نمونه)' },
      { id: 'ORD-4023', owner: 'user-a', customer: 'پخش البرز (نمونه)', amount: '۴۱۰ میلیون ریال (نمونه)' },
    ];
    let role: 'manager' | 'user-a' | 'anon' = 'manager';
    const render = () => {
      ctx.controls.textContent = '';
      ctx.controls.append(
        makeBtn('نقش: مدیر کارخانه', role === 'manager', () => { role = 'manager'; render(); }),
        makeBtn('نقش: کاربر عادی (A)', role === 'user-a', () => { role = 'user-a'; render(); }),
        makeBtn('نقش: بازدیدکننده ناشناس', role === 'anon', () => { role = 'anon'; render(); }),
      );
      ctx.stage.textContent = '';
      const visible = role === 'manager' ? allRows : role === 'user-a' ? allRows.filter((r) => r.owner === 'user-a') : [];
      if (visible.length === 0) {
        ctx.stage.append(el('div', { class: 'callout callout-danger', style: 'padding:12px;' },
          el('strong', {}, '۰ ردیف قابل مشاهده (مسدودشده توسط RLS): '),
          'کاربر ناشناس ورود نکرده است و قوانین RLS اجازه هیچ خواندنی بدون احراز هویت نمی‌دهند.'));
        setWhy(ctx, 'حتی اگر کلید Publishable عمومی باشد، بدون لاگین و تطابق قانون RLS هیچ داده‌ای برگردانده نمی‌شود.');
        return;
      }
      const ul = el('ul', { style: 'margin:0; padding-inline-start:20px; display:grid; gap:6px;' });
      visible.forEach((r) => ul.append(el('li', {}, `${r.id} — ${r.customer} — ${r.amount}`)));
      ctx.stage.append(el('p', { style: 'margin-bottom:8px; font-weight:700;' }, `ردیف‌های مجاز برای نقش فعلی (${visible.length} مورد):`), ul);
      setWhy(ctx, role === 'manager' ? 'قانون RLS برای نقش تاییدشده مدیر مجوز دیدن کل سفارش‌های نمونه را داده است.' : 'قانون RLS شرط `owner_id = auth.uid()` را چک کرد و فقط ردیف‌های خود کاربر A را نمایش داد.');
    };
    ctx.resetBtn?.addEventListener('click', () => { role = 'manager'; render(); });
    render();
  },

  'demo-16': (ctx) => {
    let path: 'draft' | 'action' = 'draft';
    let approved = false;
    const render = () => {
      ctx.controls.textContent = '';
      ctx.controls.append(
        makeBtn('مسیر ۱: تهیه پیش‌نویس گزارش شیفت', path === 'draft', () => { path = 'draft'; approved = false; render(); }),
        makeBtn('مسیر ۲: پیشنهاد ارسال پیام / تغییر قیمت', path === 'action', () => { path = 'action'; approved = false; render(); }),
      );
      ctx.stage.textContent = '';
      const steps = path === 'draft'
        ? ['۱. خواندن داده نمونه شیفت صبح (۴۸ تن گندم ← ۳۷.۴ تن آرد)', '۲. خلاصه‌سازی عددی و ثبت توقف ۱۸ دقیقه‌ای', '۳. ساخت پیش‌نویس متنی (فقط روی صفحه، بدون ارسال خودکار)']
        : ['۱. شناسایی نیاز به اعلام تاخیر به مشتری', '۲. توقف اجباری در دروازه تایید انسانی: ارسال پیام یا تغییر قیمت خودکار ممنوع است!', approved ? '۳. تایید مدیر ثبت شد: پیش‌نویس برای ارسال مجاز آماده گردید.' : '۳. در انتظار کلیک «تایید انسانی مدیر»...'];
      const box = el('div', { style: 'display:grid; gap:8px;' });
      steps.forEach((s) => box.append(el('div', { style: 'padding:9px 12px; border:1px solid var(--border-functional); border-radius:8px; background:var(--bg-paper); font-size:0.92rem;' }, s)));
      if (path === 'action' && !approved) {
        const approveBtn = el('button', { type: 'button', class: 'btn btn-primary btn-sm', style: 'justify-self:start;' }, 'تایید انسانی مدیر برای ادامه');
        approveBtn.addEventListener('click', () => { approved = true; render(); });
        box.append(approveBtn);
      }
      ctx.stage.append(box);
      setWhy(ctx, path === 'draft' ? 'ابزار فقط مجوز خواندن دارد و پیش‌نویس را برای بررسی سرپرست آماده می‌کند.' : approved ? 'پس از امضای انسانی، مسئولیت اقدام شفاف است و خطای خودکار مدل رخ نداده.' : 'ایجنت‌های قابل اتکا پیش از هر اثر بیرونی روی کاربر یا پول متوقف می‌شوند تا انسان تایید کند.');
    };
    ctx.resetBtn?.addEventListener('click', () => { path = 'draft'; approved = false; render(); });
    render();
  },

  'demo-17': (ctx) => {
    let status: 'To do' | 'In progress' | 'Review' | 'Done' = 'Review';
    let qaPassed = false;
    const render = () => {
      ctx.controls.textContent = '';
      ctx.controls.append(
        makeBtn('To do', status === 'To do', () => { status = 'To do'; render(); }),
        makeBtn('In progress', status === 'In progress', () => { status = 'In progress'; render(); }),
        makeBtn('Review', status === 'Review', () => { status = 'Review'; render(); }),
        makeBtn(qaPassed ? 'QA تایید شد ✓' : 'تیک زدن معیار QA', qaPassed, () => { qaPassed = !qaPassed; if (!qaPassed && status === 'Done') status = 'Review'; render(); }),
        makeBtn('انتقال به Done', status === 'Done', () => {
          if (!qaPassed) {
            setWhy(ctx, 'توقف! بدون تایید معیار پذیرش و نتیجه QA، کارت نمی‌تواند وارد ستون Done شود.');
            return;
          }
          status = 'Done';
          render();
        }),
      );
      ctx.stage.textContent = '';
      ctx.stage.append(
        el('div', { style: 'display:grid; gap:8px;' },
          el('div', { style: 'display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;' },
            el('strong', {}, 'TSK-104 · افزودن فیلتر تاریخ سفارش (شبیه‌سازی Notion)'),
            el('span', { class: status === 'Done' ? 'badge badge-level-start' : 'badge badge-level-optional' }, `وضعیت: ${status}`),
          ),
          el('p', { style: 'font-size:0.9rem;' }, el('strong', {}, 'بریف و محدوده: '), 'فقط فیلتر بازه تاریخ روی شاخه feat/order-date-filter؛ بدون تغییر دیتابیس.'),
          el('p', { style: 'font-size:0.9rem;' }, el('strong', {}, 'مرجع شاخه / Preview: '), 'PR #14 (نمونه) · وضعیت تست موبایل ۳۹۰px: ', qaPassed ? 'پاس شده ✓' : 'در انتظار بررسی'),
        ),
      );
      if (status !== 'Done' || qaPassed) {
        setWhy(ctx, status === 'Done' ? 'معیار پذیرش تیک خورد و وضعیت Done پس از تایید واقعی ثبت شد.' : 'بریف پرامپت، لینک PR و گزارش QA کنار هم در یک کارت ثبت می‌شوند.');
      }
    };
    ctx.resetBtn?.addEventListener('click', () => { status = 'Review'; qaPassed = false; render(); });
    render();
  },

  'demo-18': (ctx) => {
    const stages = [
      { id: 'plan', label: '۱. Plan', env: 'Notion + مالک + ناظر AI', out: 'بریف «فیلتر تاریخ سفارش» و معیار پذیرش ثبت شد.', why: 'شروع از تصمیم روشن مالک محصول، نه کدنویسی بی‌برنامه.' },
      { id: 'dev', label: '۲. Develop', env: 'Antigravity + شاخه مستقل Git', out: 'تغییر در شاخه feat/order-date-filter با داده نمونه و npm run build موفق.', why: 'توسعه روی شاخه مستقل نسخه main را دست‌نخورده نگه می‌دارد.' },
      { id: 'review', label: '۳. Review', env: 'GitHub PR + لینک Preview + QA', out: 'بررسی تفاوت فایل‌ها، نمایش موبایل ۳۹۰px و کنترل کلیدها.', why: 'بازبینی روی لینک واقعی Preview قبل از ادغام، خطاهای ظاهری را شکار می‌کند.' },
      { id: 'reject', label: '↺ برگشت اصلاح', env: 'بازگشت به همان شاخه کاری', out: 'اگر خطا بود: ثبت باگ در Notion ← اصلاح روی همان شاخه ← Preview تازه (main دست نخورد).', why: 'هیچ اصلاحی مستقیماً در main زده نمی‌شود؛ کل چرخه روی شاخه کاری امن تکرار می‌شود.' },
      { id: 'release', label: '۴. Release', env: 'Merge به main + Build Production', out: 'پس از تأیید مالک، PR ادغام و Production به‌روز شد (جدا از Migration دیتابیس).', why: 'فقط نسخه تأییدشده وارد main می‌شود و تغییر ساختار داده مسیر مستقل خود را دارد.' },
      { id: 'monitor', label: '۵. Monitor', env: 'پایش + تسک بعدی', out: 'بررسی لاگ‌های بدون PII و بازخورد کاربران؛ تعریف تسک بعدی در Notion.', why: 'محصول بعد از انتشار رها نمی‌شود؛ بازخورد واقعی چرخه بعدی را می‌سازد.' },
    ];
    let idx = 0;
    const render = () => {
      ctx.controls.textContent = '';
      stages.forEach((s, i) => ctx.controls.append(makeBtn(s.label, i === idx, () => { idx = i; render(); })));
      const cur = stages[idx];
      ctx.stage.textContent = '';
      ctx.stage.append(
        el('div', { style: 'display:grid; gap:8px;' },
          el('div', {}, el('strong', {}, 'محیط‌های درگیر: '), cur.env),
          el('div', { class: cur.id === 'reject' ? 'callout callout-warn' : 'callout callout-success', style: 'padding:10px 14px;' },
            el('strong', {}, 'خروجی ملموس مرحله: '), cur.out),
          el('small', {}, 'یادآوری: مسیر اجرای کاربر (Browser ↔ Next.js/Vercel ↔ PostgreSQL) از مسیر توسعه کد جداست.'),
        ),
      );
      setWhy(ctx, cur.why);
    };
    ctx.resetBtn?.addEventListener('click', () => { idx = 0; render(); });
    render();
  },

  'demo-19': (ctx) => {
    const groups = [
      { title: 'پیش از Commit', items: ['نبود کلید API یا فایل .env در git diff', 'تغییرات فقط در شاخه کاری تسک', 'پیام Commit دقیق و گویا'] },
      { title: 'پیش از Preview و Merge', items: ['تست عرض موبایل ۳۹۰px بدون اسکرول افقی', 'مدیریت حالت خالی، بارگذاری و خطا', 'نبود خطای قرمز در Console و Build Log'] },
      { title: 'پیش از Production و Migration', items: ['آزمایش قوانین RLS با دو نقش متفاوت', 'گرفتن Backup پیش از Migration', 'تایید نهایی مالک محصول'] },
    ];
    const scenarios = [
      { label: 'تست سناریو: سایت باز نمی‌شود', result: 'رد موقت تا بررسی Build Log و Base Path / DNS (بدون حدس زدن).', why: 'مشاهده مستقیم لاگ سرور یا تنظیم دامنه دقیق‌تر از حدس است.' },
      { label: 'تست سناریو: API خطای ۴۰۱ می‌دهد', result: 'رد موقت: بررسی کلید محرمانه در سرور (هرگز کلید در مرورگر قرار نگیرد).', why: 'کد ۴۰۱ مشکل احراز هویت است و معمولاً از کلید نامعتبر یا نشست منقضی ناشی می‌شود.' },
      { label: 'تست سناریو: کاربر داده غیرمجاز می‌بیند', result: 'توقف فوری! بستن دسترسی تا اصلاح قوانین RLS و تست دو نقش روی داده نمونه.', why: 'نشت دسترسی یک نقص بحرانی امنیتی است و هیچ تأخیری مجاز نیست.' },
    ];
    let checked: Record<string, boolean> = {};
    let activeScenario: number | null = null;
    const render = () => {
      ctx.controls.textContent = '';
      scenarios.forEach((sc, i) => ctx.controls.append(makeBtn(sc.label, activeScenario === i, () => { activeScenario = i; render(); })));
      ctx.stage.textContent = '';
      const wrap = el('div', { style: 'display:grid; gap:10px;' });
      groups.forEach((g, gi) => {
        const det = el('details', { open: 'true', style: 'border:1px solid var(--border-functional); border-radius:8px; padding:10px 12px; background:var(--bg-surface);' },
          el('summary', { style: 'font-weight:700; cursor:pointer;' }, g.title),
        );
        const list = el('div', { style: 'display:grid; gap:6px; margin-top:8px;' });
        g.items.forEach((txt, ii) => {
          const key = `${gi}-${ii}`;
          const cb = el('input', { type: 'checkbox', style: 'width:18px; height:18px; accent-color:var(--accent-forest);' });
          cb.checked = !!checked[key];
          cb.addEventListener('change', () => {
            checked[key] = cb.checked;
            const totalChecked = Object.values(checked).filter(Boolean).length;
            setWhy(ctx, `${totalChecked} از ۹ مورد چک‌لیست در این شبیه‌سازی علامت خورد.`);
          });
          list.append(el('label', { style: 'display:flex; align-items:center; gap:8px; cursor:pointer; font-size:0.9rem;' }, cb, document.createTextNode(txt)));
        });
        det.append(list);
        wrap.append(det);
      });
      if (activeScenario !== null) {
        const s = scenarios[activeScenario];
        wrap.append(el('div', { class: 'callout callout-danger', style: 'padding:12px;' }, el('strong', {}, 'نتیجه بررسی: '), s.result));
        setWhy(ctx, s.why);
      }
      ctx.stage.append(wrap);
    };
    ctx.resetBtn?.addEventListener('click', () => { checked = {}; activeScenario = null; render(); setWhy(ctx, 'چک‌لیست و سناریوهای QA بازگردانی شدند.'); });
    render();
    setWhy(ctx, 'بخش‌های چک‌لیست را بررسی کنید یا یکی از سه سناریوی عیب‌یابی بالا را کلیک کنید.');
  },
};
