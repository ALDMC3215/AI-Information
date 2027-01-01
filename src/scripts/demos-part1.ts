import { parseInlineSegments } from '../utils/format-text';

export interface DemoContext {
  controls: HTMLElement;
  stage: HTMLElement;
  why: HTMLElement;
  resetBtn: HTMLButtonElement | null;
}

function appendFormatted(target: HTMLElement, text: string): void {
  for (const seg of parseInlineSegments(text)) {
    if (seg.type === 'code') {
      const code = document.createElement('code');
      code.className = 'inline-code';
      code.dir = 'ltr';
      code.textContent = seg.value;
      target.append(code);
    } else if (seg.type === 'strong') {
      const st = document.createElement('strong');
      for (const ch of seg.children) {
        if (ch.type === 'code') {
          const code = document.createElement('code');
          code.className = 'inline-code';
          code.dir = 'ltr';
          code.textContent = ch.value;
          st.append(code);
        } else {
          st.append(document.createTextNode(ch.value));
        }
      }
      target.append(st);
    } else {
      target.append(document.createTextNode(seg.value));
    }
  }
}

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs?: Record<string, string>,
  ...children: Array<Node | string>
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (attrs) {
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'class') node.className = v;
      else node.setAttribute(k, v);
    });
  }
  const rawOnly = tag === 'pre' || tag === 'code';
  children.forEach((ch) => {
    if (typeof ch !== 'string') node.append(ch);
    else if (rawOnly) node.append(document.createTextNode(ch));
    else appendFormatted(node, ch);
  });
  return node;
}

export function makeBtn(label: string, active: boolean, onClick: () => void): HTMLButtonElement {
  const b = el('button', {
    type: 'button',
    class: active ? 'filter-pill btn-primary' : 'filter-pill',
    'aria-pressed': String(active),
  }, label);
  b.addEventListener('click', onClick);
  return b;
}

export function setWhy(ctx: DemoContext, text: string): void {
  ctx.why.textContent = '';
  const strong = document.createElement('strong');
  strong.textContent = 'پشت صحنه و معنای واقعی: ';
  ctx.why.append(strong);
  appendFormatted(ctx.why, text);
}

export const DEMO_BUILDERS_PART_1: Record<string, (ctx: DemoContext) => void> = {
  'demo-00': (ctx) => {
    const stages = [
      {
        label: 'ایده خام',
        title: 'ایده خام بدون ساختار',
        output: '«می‌خواهم وضعیت سفارش‌های کارخانه را هر روز در یک داشبورد ببینم.»',
        gate: 'نقطه تصمیم ۰: بدون تعریف مخاطب، داده نمونه و مرز پروژه، هر ابزاری حدس متفاوتی می‌زند.',
        why: 'ایده خام نیاز کسب‌وکار را می‌گوید اما هنوز به بریف اجرایی تبدیل نشده است.',
      },
      {
        label: '۱. مسئله و معیار',
        title: 'مرحله ۱ · تعریف مسئله و مخاطب',
        output: 'مخاطب: مدیر فروش و سرپرست شیفت · ستون‌ها: شناسه، مشتری ساختگی، نوع آرد، کیسه، وضعیت · معیار: خوانایی در موبایل ۳۹۰px.',
        gate: 'تصمیم انسانی ۱: تایید فهرست اطلاعات ضروری پیش از رنگ و کد.',
        why: 'تا مشخص نشود کاربر چه چیزی باید در ۵ ثانیه ببیند، طراحی بی‌هدف است.',
      },
      {
        label: '۲. معماری ساده',
        title: 'مرحله ۲ · انتخاب معماری متناسب',
        output: 'نسخه آزمایشی اول با داده نمونه JSON در مرورگر ساخته می‌شود (هنوز نیازی به دیتابیس زنده نیست).',
        gate: 'تصمیم انسانی ۲: جلوگیری از پیچیدگی زودهنگام سرور و هزینه اضافه.',
        why: 'ابتدا ظاهر و جریان کار را روی داده ساختگی می‌سنجیم.',
      },
      {
        label: '۳. ساخت نمونه',
        title: 'مرحله ۳ · اجرای محلی با داده نمونه',
        output: 'کارت‌های سفارش نمونه، فیلتر شیفت و نمایش وضعیت خالی روی سیستم محلی آماده تست می‌شوند.',
        gate: 'تصمیم انسانی ۳: تایید ظاهر و نبود داده واقعی کارخانه در نمونه.',
        why: 'داده ساختگی اجازه می‌دهد بدون ریسک نشت، کل رابط را بسازیم.',
      },
      {
        label: '۴. بازبینی و شاخه',
        title: 'مرحله ۴ · شاخه Git و لینک Preview',
        output: 'تغییرات روی شاخه جدا، بررسی PR و تست روی لینک آنلاین Preview در دسکتاپ و گوشی.',
        gate: 'تصمیم انسانی ۴: تأیید یا برگشت برای اصلاح روی همان شاخه.',
        why: 'نسخه اصلی دست نمی‌خورد تا تغییر در Preview با چشم دیده شود.',
      },
      {
        label: '۵. انتشار امن',
        title: 'مرحله ۵ · امنیت و بهره‌برداری',
        output: 'کلیدهای سرور جدا از مرورگر، احراز هویت و قواعد RLS بررسی و سپس به تولید منتقل می‌شوند.',
        gate: 'تصمیم انسانی ۵: کنترل دسترسی قبل از ورود اولین رکورد واقعی.',
        why: 'پروژه واقعی تنها پس از تست دسترسی و پشتیبان‌گیری برای داده مالی آماده است.',
      },
    ];
    let idx = 0;
    const render = () => {
      ctx.controls.textContent = '';
      stages.forEach((s, i) => ctx.controls.append(makeBtn(s.label, i === idx, () => { idx = i; render(); })));
      const cur = stages[idx];
      ctx.stage.textContent = '';
      ctx.stage.append(
        el('h4', {}, cur.title),
        el('p', { style: 'margin-top:8px;' }, cur.output),
        el('div', { class: 'callout callout-success', style: 'margin-top:12px; padding:10px 14px;' }, cur.gate),
      );
      setWhy(ctx, cur.why);
    };
    ctx.resetBtn?.addEventListener('click', () => { idx = 0; render(); });
    render();
  },

  'demo-01': (ctx) => {
    const modes = {
      file: {
        label: 'فایل محلی (file://)',
        url: 'file:///C:/Users/demo/factory-dashboard/index.html',
        who: 'فقط خود شما روی همین کامپیوتر',
        colleague: 'خطای دسترسی: همکار فایل روی هارد شما را ندارد.',
        why: 'نشانی file:// به دیسک شخصی سیستم شما اشاره می‌کند و از اینترنت دیده نمی‌شود.',
      },
      local: {
        label: 'سرور آزمایشی محلی (localhost)',
        url: 'http://localhost:4321/orders',
        who: 'فقط مرورگر همین کامپیوتر حین اجرای dev',
        colleague: 'باز نمی‌شود: کلمه localhost روی سیستم همکار به دستگاه خود او اشاره می‌کند.',
        why: 'localhost محیط آزمایشی شخصی شما برای پیش‌نمایش زنده هنگام ساخت است.',
      },
      online: {
        label: 'منتشرشده آنلاین (https://)',
        url: 'https://preview.factory-demo.example/orders/',
        who: 'شما، همکاران و هر کاربر مجاز از طریق اینترنت',
        colleague: 'باز می‌شود (و اگر حفاظت دسترسی بگذارید فقط افراد مجاز وارد می‌شوند).',
        why: 'پس از Deploy روی سرویس میزبانی و DNS، فایل‌های Build از سرور عمومی یا محافظت‌شده تحویل می‌شوند.',
      },
    } as const;
    type ModeKey = keyof typeof modes;
    let mode: ModeKey = 'file';
    const render = () => {
      ctx.controls.textContent = '';
      (Object.keys(modes) as ModeKey[]).forEach((k) => {
        ctx.controls.append(makeBtn(modes[k].label, mode === k, () => { mode = k; render(); }));
      });
      const m = modes[mode];
      ctx.stage.textContent = '';
      ctx.stage.append(
        el('div', { style: 'display:grid; gap:10px;' },
          el('div', {}, el('strong', {}, 'نشانی در نوار مرورگر: '), el('code', { class: 'inline-code', dir: 'ltr' }, m.url)),
          el('div', {}, el('strong', {}, 'چه کسی می‌بیند؟ '), m.who),
          el('div', { class: mode === 'online' ? 'callout callout-success' : 'callout callout-warn', style: 'padding:10px 14px;' },
            el('strong', {}, 'نتیجه ارسال لینک برای همکار: '), m.colleague),
        ),
      );
      setWhy(ctx, m.why);
    };
    ctx.resetBtn?.addEventListener('click', () => { mode = 'file'; render(); });
    render();
  },

  'demo-02': (ctx) => {
    const happySteps = [
      { title: '۱. کلیک کاربر در مرورگر', desc: 'مدیر روی دکمه «نمایش سفارش ORD-4021» در Front-end کلیک می‌کند.', why: 'مرورگر فقط واکنش اولیه را می‌گیرد و خودش داده را در حافظه ندارد.' },
      { title: '۲. ارسال درخواست API (GET)', desc: 'مرورگر یک درخواست استاندارد به Endpoint `/api/orders/ORD-4021` می‌فرستد.', why: 'API مسیر قراردادی میان ظاهر سایت و سرور پشت صحنه است.' },
      { title: '۳. بررسی مجوز در سرور (Back-end)', desc: 'سرور هویت کاربر و مجوز دیدن سفارش کارخانه را بررسی می‌کند.', why: 'کلیدها و بررسی امنیتی همیشه در سرور می‌مانند تا مرورگر نتواند دور بزند.' },
      { title: '۴. خواندن از پایگاه داده (Database)', desc: 'سرور سطر سفارش `ORD-4021` را از جدول `orders` می‌خواند.', why: 'داده‌های پایدار در دیتابیس نگهداری می‌شوند، نه در کد HTML.' },
      { title: '۵. بازگشت JSON و نمایش کارت', desc: 'پاسخ `{"id":"ORD-4021","qtyBags":120,"status":"approved"}` به مرورگر رسیده و کارت سبز «تأییدشده» رسم می‌شود.', why: 'Front-end داده خام JSON را می‌گیرد و در چیدمان زیبا به کاربر نشان می‌دهد.' },
    ];
    const errors = {
      none: null,
      notfound: { title: 'خطای ۴۰۴ · سفارش پیدا نشد', msg: 'ارتباط با سرور برقرار شد اما شناسه‌ای با کد ORD-9999 در جدول نیست.', why: 'تفاوت با قطع اینترنت: سرور پاسخ داده اما رکورد یا مسیر وجود ندارد.' },
      network: { title: 'خطای شبکه · ارتباط قطع شد', msg: 'درخواست اصلاً به سرور نرسید؛ اینترنت کاربر قطع یا سرور از دسترس خارج است.', why: 'هیچ کد HTTP برنگشته است؛ باید دکمه «تلاش مجدد» نشان داد.' },
      denied: { title: 'خطای ۴۰۳ · دسترسی رد شد', msg: 'سرور درخواست را دید اما حساب فعلی مجوز مشاهده این سفارش را ندارد.', why: 'کنترل دسترسی Back-end جلوی نمایش داده غیرمجاز را گرفت.' },
    } as const;
    type ErrKey = keyof typeof errors;
    let step = 0;
    let err: ErrKey = 'none';
    const render = () => {
      ctx.controls.textContent = '';
      ctx.controls.append(
        makeBtn('مرحله قبل', false, () => { err = 'none'; step = Math.max(0, step - 1); render(); }),
        makeBtn('نمایش مرحله بعد ←', err === 'none', () => { err = 'none'; step = Math.min(happySteps.length - 1, step + 1); render(); }),
        makeBtn('حالت خطا: ۴۰۴ پیدا نشد', err === 'notfound', () => { err = 'notfound'; render(); }),
        makeBtn('حالت خطا: قطع شبکه', err === 'network', () => { err = 'network'; render(); }),
        makeBtn('حالت خطا: ۴۰۳ رد دسترسی', err === 'denied', () => { err = 'denied'; render(); }),
      );
      ctx.stage.textContent = '';
      if (err !== 'none') {
        const e = errors[err]!;
        ctx.stage.append(
          el('div', { class: 'callout callout-danger', style: 'padding:14px;' },
            el('h4', {}, e.title),
            el('p', { style: 'margin-top:6px;' }, e.msg),
          ),
        );
        setWhy(ctx, e.why);
        return;
      }
      const list = el('div', { style: 'display:grid; gap:8px;' });
      happySteps.forEach((st, i) => {
        const active = i === step;
        const done = i < step;
        const box = el('div', {
          style: `padding:10px 12px; border-radius:8px; border:1px solid ${active ? 'var(--accent-forest)' : 'var(--border-functional)'}; background:${active ? 'var(--accent-mint)' : done ? 'var(--bg-subtle)' : 'var(--bg-surface)'};`,
        },
          el('strong', {}, st.title),
          el('p', { style: 'font-size:0.9rem; margin-top:4px;' }, st.desc),
        );
        list.append(box);
      });
      ctx.stage.append(list);
      setWhy(ctx, happySteps[step].why);
    };
    ctx.resetBtn?.addEventListener('click', () => { step = 0; err = 'none'; render(); });
    render();
  },

  'demo-03': (ctx) => {
    let mode: 'html' | 'css' | 'js' = 'html';
    let submitted = false;
    const render = () => {
      ctx.controls.textContent = '';
      ctx.controls.append(
        makeBtn('۱. فقط HTML (اسکلت)', mode === 'html', () => { mode = 'html'; submitted = false; render(); }),
        makeBtn('۲. HTML + CSS (ظاهر)', mode === 'css', () => { mode = 'css'; submitted = false; render(); }),
        makeBtn('۳. HTML + CSS + JS (رفتار)', mode === 'js', () => { mode = 'js'; submitted = false; render(); }),
      );
      ctx.stage.textContent = '';
      const btnStyle =
        mode === 'html'
          ? 'all:revert; padding:4px 8px; font-size:14px;'
          : submitted
            ? 'background:var(--bg-subtle); color:var(--ink-muted); border:1px solid var(--border-strong); padding:10px 18px; border-radius:8px; cursor:not-allowed; font-weight:700;'
            : 'background:var(--accent-forest); color:var(--on-accent); border:0; padding:10px 18px; border-radius:8px; font-weight:700;';
      const actionBtn = el('button', { type: 'button', style: btnStyle }, submitted ? 'ثبت شد (غیرفعال)' : 'ثبت گزارش شیفت نمونه');
      if (mode === 'js' && submitted) actionBtn.disabled = true;
      const status = el('p', { style: 'margin-top:10px; font-size:0.92rem;' },
        mode === 'html'
          ? 'فقط ساختار متنی دکمه وجود دارد؛ بدون رنگ، فاصله و بدون واکنش به کلیک.'
          : mode === 'css'
            ? 'رنگ و فاصله با CSS زیبا شده است؛ اما هنوز اگر رویش کلیک کنید هیچ پیام یا وضعیت جدیدی ثبت نمی‌شود.'
            : submitted
              ? 'پیام وضعیت: گزارش شیفت نمونه با موفقیت در حالت نمایشی ثبت شد و دکمه برای جلوگیری از ارسال تکراری disabled شد.'
              : 'روی دکمه سبز کلیک کنید تا واکنش JavaScript (تغییر پیام، تغییر رنگ و وضعیت disabled) را ببینید.',
      );
      actionBtn.addEventListener('click', () => {
        if (mode === 'js') {
          submitted = true;
          render();
          setWhy(ctx, 'JavaScript رویداد کلیک را گرفت، متن پیام را عوض کرد و برای جلوگیری از کلیک تکراری دکمه را disabled کرد.');
        } else {
          setWhy(ctx, mode === 'html' ? 'بدون CSS و JS، دکمه فقط ظاهر خام مرورگر دارد و رفتاری ندارد.' : 'CSS فقط ظاهر را زیبا می‌کند؛ برای واکنش به کلیک به JavaScript نیاز است.');
        }
      });
      ctx.stage.append(actionBtn, status);
      if (!submitted) {
        setWhy(ctx, mode === 'html' ? 'HTML فقط می‌گوید «این یک دکمه است».' : mode === 'css' ? 'CSS ظاهر دکمه را تغییر می‌دهد اما هنوز واکنش کلیکی ندارد.' : 'حالا JavaScript فعال است؛ دکمه را امتحان کنید!');
      }
    };
    ctx.resetBtn?.addEventListener('click', () => { mode = 'html'; submitted = false; render(); });
    render();
  },

  'demo-04': (ctx) => {
    let pad = 16;
    let mar = 12;
    const render = () => {
      ctx.controls.textContent = '';
      ctx.controls.append(
        makeBtn('Padding کم (8px)', pad === 8, () => { pad = 8; render(); setWhy(ctx, 'Padding کم باعث شد متن داخل کارت به خط کادر نزدیک و فشرده شود.'); }),
        makeBtn('Padding استاندارد (20px)', pad === 20, () => { pad = 20; render(); setWhy(ctx, 'افزایش Padding فضای تنفس داخل کارت را بیشتر کرد، بی‌آنکه فاصله با کارت همسایه عوض شود.'); }),
        makeBtn('Margin کم (4px)', mar === 4, () => { mar = 4; render(); setWhy(ctx, 'Margin بیرونی کم باعث شد دو کارت سفارش به هم نزدیک و چسبیده شوند.'); }),
        makeBtn('Margin استاندارد (24px)', mar === 24, () => { mar = 24; render(); setWhy(ctx, 'افزایش Margin بین کارت‌های مجاور فاصله بیرونی انداخت.'); }),
      );
      ctx.stage.textContent = '';
      const wrapper = el('div', { style: 'background:var(--status-warning-bg); padding:8px; border:1px dashed var(--status-warning); border-radius:8px;' });
      const card1 = el('div', {
        style: `background:var(--bg-surface); border:2px solid var(--accent-forest); border-radius:8px; padding:${pad}px; margin-bottom:${mar}px;`,
      }, el('strong', {}, 'کارت سفارش نمونه ۱'), el('div', { style: 'font-size:0.875rem; color:var(--ink-secondary);' }, `Padding: ${pad}px | Margin پایین: ${mar}px`));
      const card2 = el('div', {
        style: `background:var(--bg-surface); border:2px solid var(--border-strong); border-radius:8px; padding:${pad}px;`,
      }, el('strong', {}, 'کارت سفارش نمونه ۲'), el('div', { style: 'font-size:0.875rem; color:var(--ink-secondary);' }, 'این کارت برای دیدن اثر Margin زیر کارت اول قرار گرفته است.'));
      wrapper.append(card1, card2);
      ctx.stage.append(wrapper);
    };
    ctx.resetBtn?.addEventListener('click', () => { pad = 16; mar = 12; render(); setWhy(ctx, 'حالت پیش‌فرض مدل جعبه‌ای بازیابی شد.'); });
    render();
    setWhy(ctx, 'تغییر Padding فقط فضای داخلی را باز می‌کند؛ تغییر Margin فاصله بین دو کارت را زیاد می‌کند.');
  },

  'demo-05': (ctx) => {
    let view: 'desktop' | 'mobile' = 'desktop';
    const render = () => {
      ctx.controls.textContent = '';
      ctx.controls.append(
        makeBtn('نمای دسکتاپ (۱۲۰۰px)', view === 'desktop', () => { view = 'desktop'; render(); }),
        makeBtn('نمای موبایل (۳۹۰px)', view === 'mobile', () => { view = 'mobile'; render(); }),
      );
      ctx.stage.textContent = '';
      const box = el('div', {
        style: view === 'mobile'
          ? 'max-width:340px; margin-inline:auto; border:2px solid var(--border-strong); border-radius:12px; padding:12px; background:var(--bg-paper);'
          : 'width:100%; border:1px solid var(--border-strong); border-radius:10px; padding:14px; background:var(--bg-paper);',
      });
      const grid = el('div', {
        style: view === 'mobile'
          ? 'display:grid; grid-template-columns:1fr; gap:10px;'
          : 'display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:12px;',
      });
      ['تولید شیفت صبح: ۳۷.۴ تن', 'سفارش‌های باز: ۳ مورد', 'کیفیت آزمایشگاه: تأییدشده'].forEach((t) => {
        grid.append(el('div', { style: 'padding:12px; background:var(--bg-surface); border:1px solid var(--border-functional); border-radius:8px; font-size:0.9rem; font-weight:600;' }, t));
      });
      box.append(el('div', { style: 'font-size:0.8125rem; color:var(--ink-muted); margin-bottom:8px;' }, view === 'mobile' ? 'عرض شبیه‌سازی‌شده: ۳۹۰px (ستون‌ها زیر هم)' : 'عرض دسکتاپ: ۳ ستون کنار هم'), grid);
      ctx.stage.append(box);
      setWhy(ctx, view === 'mobile' ? 'با Media Query، گرید سه‌ستونه در موبایل تک‌ستونه می‌شود تا متن بدون اسکرول افقی و بریدگی خوانده شود.' : 'در عرض زیاد دسکتاپ سه کارت آمار کنار هم جا می‌شوند و نگاه مدیریتی سریع می‌دهند.');
    };
    ctx.resetBtn?.addEventListener('click', () => { view = 'desktop'; render(); });
    render();
  },

  'demo-06': (ctx) => {
    const cases = [
      { id: 'intro', label: 'معرفی کارخانه و محصولات', stack: 'HTML + CSS + مقدار کم JS (یا Astro استاتیک)', avoid: 'نیازی به سرور اختصاصی، دیتابیس یا نصب چند کتابخانه انیمیشن نیست.', why: 'سایت معرفی ایستا بدون Back-end امن‌تر، سریع‌تر و کم‌هزینه‌تر است.' },
      { id: 'manual', label: 'کتابچه آموزشی یا مستندات', stack: 'Astro + TypeScript + داده‌های محلی', avoid: 'نیازی به پایگاه داده زنده یا اتصال پولی برای خواندن متن نیست.', why: 'ساختار استاتیک تمام صفحات را سریع و قابل جستجو تولید می‌کند.' },
      { id: 'orders', label: 'سیستم ثبت سفارش چندکاربره', stack: 'Next.js + سرور امن + PostgreSQL / Supabase (Auth + RLS)', avoid: 'هرگز کلید محرمانه یا دسترسی دیتابیس را در مرورگر نگذارید.', why: 'چند کاربر هم‌زمان و نیاز به مجوز دسترسی نیازمند معماری کامل سرور و دیتابیس است.' },
      { id: 'showcase', label: 'نمایش سه‌بعدی بسته‌بندی محصول', stack: 'صفحه معرفی سبک + Three.js یا Spline فقط در بخش نمایش محصول', avoid: 'از صحنه‌های سنگین ۳بعدی در جداول و داشبوردهای روزمره خودداری کنید.', why: 'گرافیک سه‌بعدی برای معرفی محصول جذاب است اما در داشبورد سرعت کار را کم می‌کند.' },
    ];
    let active = 0;
    const render = () => {
      ctx.controls.textContent = '';
      cases.forEach((c, i) => ctx.controls.append(makeBtn(c.label, i === active, () => { active = i; render(); })));
      const cur = cases[active];
      ctx.stage.textContent = '';
      ctx.stage.append(
        el('div', { style: 'display:grid; gap:10px;' },
          el('div', {}, el('strong', {}, 'پشته پیشنهادی متناسب: '), el('code', { class: 'inline-code', dir: 'ltr' }, cur.stack)),
          el('div', { class: 'callout callout-warn', style: 'padding:10px 14px;' }, el('strong', {}, 'پرهیز از پیچیدگی اضافه: '), cur.avoid),
        ),
      );
      setWhy(ctx, cur.why);
    };
    ctx.resetBtn?.addEventListener('click', () => { active = 0; render(); });
    render();
  },

  'demo-tools-access': (ctx) => {
    const tools = [
      { id: 'chat', label: 'ChatGPT / Gemini', input: 'توضیح مسئله و عکس الهام', output: 'تحلیل، پرامپت بریف و گزارش QA', access: 'فقط متن و فایل آپلودی گفت‌وگو؛ دسترسی مستقیم به پوشه کامپیوتر ندارد.', why: 'بهترین گزینه برای تفکر، طراحی ساختار و نظارت قبل از کدنویسی.' },
      { id: 'aistudio', label: 'Google AI Studio', input: 'پرامپت و پارامتر تست مدل', output: 'آزمایش پاسخ مدل و نمونه کد اتصال API', access: 'محیط ابری آزمایشی گوگل؛ پروژه واقعی روی دیسک را دستکاری نمی‌کند.', why: 'مناسب آزمودن رفتار مدل پیش از اتصال به سرور برنامه.' },
      { id: 'antigravity', label: 'Google Antigravity (IDE + Agent)', input: 'بریف اجرایی تأییدشده + کد مخزن', output: 'تغییر فایل‌ها، اجرای Build، تست و Commit روی شاخه', access: 'دسترسی مستقیم به فایل‌های پروژه و ترمینال (نیازمند بررسی مجوز قبل از تایید).', why: 'وقتی کار از ایده به فایل‌های واقعی پروژه می‌رسد این محیط اجرا را پیش می‌برد.' },
      { id: 'builders', label: 'Lovable / Webflow / Wix', input: 'پرامپت توصیفی یا ویرایش بصری', output: 'پیش‌نمونه سریع یا سایت معرفی بدون کدنویسی عمیق', access: 'محیط ابری خود سرویس؛ در دیتابیس و کنترل دسترسی سازمانی محدودیت دارد.', why: 'برای تست سریع ایده مناسب است، اما برای سامانه مالی باید کنترل کامل معماری را سنجید.' },
    ];
    let idx = 0;
    const render = () => {
      ctx.controls.textContent = '';
      tools.forEach((t, i) => ctx.controls.append(makeBtn(t.label, i === idx, () => { idx = i; render(); })));
      const cur = tools[idx];
      ctx.stage.textContent = '';
      ctx.stage.append(
        el('div', { style: 'display:grid; gap:8px;' },
          el('div', {}, el('strong', {}, 'ورودی: '), cur.input),
          el('div', {}, el('strong', {}, 'خروجی: '), cur.output),
          el('div', { class: 'callout callout-warn', style: 'padding:10px 14px;' }, el('strong', {}, 'محدوده دسترسی: '), cur.access),
        ),
      );
      setWhy(ctx, cur.why);
    };
    ctx.resetBtn?.addEventListener('click', () => { idx = 0; render(); });
    render();
  },

  'demo-07': (ctx) => {
    let mode: 'weak' | 'strong' = 'weak';
    const render = () => {
      ctx.controls.textContent = '';
      ctx.controls.append(
        makeBtn('پرامپت مبهم', mode === 'weak', () => { mode = 'weak'; render(); }),
        makeBtn('پرامپت ساختاریافته ۱۰ جزئی', mode === 'strong', () => { mode = 'strong'; render(); }),
      );
      ctx.stage.textContent = '';
      if (mode === 'weak') {
        ctx.stage.append(
          el('div', { class: 'callout callout-danger', style: 'padding:12px;' },
            el('strong', {}, 'درخواست مبهم: '), '«یه داشبورد قشنگ برای کارخانه بساز»'),
          el('p', { style: 'margin-top:10px;' }, 'نتیجه محتمل: ایجنت حدس می‌زند؛ شاید رنگ بنفش و گرادیان بسازد، فونت انگلیسی بگذارد، بخش‌های دیتابیس خیالی اضافه کند و منوی اصلی را عوض کند.'),
        );
        setWhy(ctx, 'وقتی مخاطب، محدوده فایل و موارد ممنوع مشخص نیستند، AI جای خالی‌ها را با حدس‌های عمومی پر می‌کند.');
      } else {
        ctx.stage.append(
          el('div', { class: 'callout callout-success', style: 'padding:12px;' },
            el('strong', {}, 'بریف اجرایی روشن (اجزای کلیدی برجسته):'),
            el('ul', { style: 'margin:8px 0 0; padding-inline-start:20px;' },
              el('li', {}, el('strong', {}, 'هدف و مخاطب: '), 'اصلاح فاصله کارت‌های سفارش برای مدیر کارخانه'),
              el('li', {}, el('strong', {}, 'فایل مجاز: '), 'فقط فایل استایل کارت داشبورد با داده نمونه'),
              el('li', {}, el('strong', {}, 'موارد ممنوع: '), 'دیتابیس، API و Navigation تغییر نکنند'),
              el('li', {}, el('strong', {}, 'معیار پذیرش: '), 'خوانا در موبایل ۳۹۰px بدون اسکرول افقی + Build موفق'),
            ),
          ),
        );
        setWhy(ctx, 'تعیین فایل مجاز، موارد ممنوع و معیار پذیرش باعث می‌شود خروجی دقیق، قابل آزمایش و بدون تخریب بخش‌های سالم باشد.');
      }
    };
    ctx.resetBtn?.addEventListener('click', () => { mode = 'weak'; render(); });
    render();
  },

  'demo-08': (ctx) => {
    let state: 'before' | 'after' = 'before';
    const render = () => {
      ctx.controls.textContent = '';
      ctx.controls.append(
        makeBtn('نمای قبل (مشکل‌دار)', state === 'before', () => { state = 'before'; render(); }),
        makeBtn('نمای بعد (اصلاح‌شده)', state === 'after', () => { state = 'after'; render(); }),
      );
      ctx.stage.textContent = '';
      if (state === 'before') {
        ctx.stage.append(
          el('div', { style: 'background:#eaeaea; color:#8d8d8d; padding:8px; border-radius:4px; font-size:12px;' },
            el('div', {}, 'گزارش شیفت امروز کارخانه آرد نمونه تولید گندم ۴۸ تن آرد ۳۷ تن خط متوقف شد دقیقه ۱۸ بررسی'),
            el('button', { type: 'button', style: 'background:#dcdcdc; color:#9e9e9e; border:0; padding:3px 6px; margin-top:4px; font-size:11px;' }, 'تایید'),
          ),
          el('ul', { style: 'margin:10px 0 0; padding-inline-start:20px; font-size:0.9rem; color:var(--status-error);' },
            el('li', {}, 'کنتراست متن خاکستری خیلی کم و ناخوانا است.'),
            el('li', {}, 'تیتر و ارقام کلیدی سلسله‌مراتب و فضای سفید ندارند.'),
            el('li', {}, 'دکمه «تایید» خیلی کوچک و نامشخص است (Affordance ضعیف).'),
          ),
        );
        setWhy(ctx, 'در طرح قبل کاربر در ۵ ثانیه اول نمی‌فهمد عدد اصلی چیست و دکمه اقدام کجاست.');
      } else {
        ctx.stage.append(
          el('div', { style: 'background:var(--bg-surface); border:1px solid var(--border-strong); border-radius:10px; padding:18px; display:grid; gap:12px;' },
            el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' },
              el('strong', { style: 'font-size:1.1rem;' }, 'گزارش شیفت صبح (داده نمونه)'),
              el('span', { class: 'badge badge-level-start' }, 'توقف جزئی: ۱۸ دقیقه'),
            ),
            el('div', { style: 'display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:10px;' },
              el('div', { style: 'padding:10px; background:var(--bg-subtle); border-radius:8px;' }, el('small', {}, 'گندم ورودی'), el('div', { style: 'font-weight:800; font-size:1.1rem;' }, '۴۸ تن')),
              el('div', { style: 'padding:10px; background:var(--bg-subtle); border-radius:8px;' }, el('small', {}, 'آرد خروجی'), el('div', { style: 'font-weight:800; font-size:1.1rem;' }, '۳۷.۴ تن')),
            ),
            el('button', { type: 'button', class: 'btn btn-primary', style: 'justify-self:start;' }, 'تأیید و ثبت بازبینی سرپرست'),
          ),
        );
        setWhy(ctx, 'کنتراست بالای متن، جدا کردن دو عدد مهم، فضای سفید کافی و دکمه واضح ۴۴px فهم و اقدام اصلی را فوری می‌کند.');
      }
    };
    ctx.resetBtn?.addEventListener('click', () => { state = 'before'; render(); });
    render();
  },

  'demo-09': (ctx) => {
    const files = [
      { path: 'package.json', role: 'شناسنامه پروژه، کتابخانه‌ها و دستورهای npm', code: '{\n  "name": "factory-sample",\n  "scripts": { "dev": "vite", "build": "vite build" }\n}' },
      { path: 'index.html', role: 'نقطه ورود صفحه و ساختار پایه HTML', code: '<!doctype html>\n<html lang="fa" dir="rtl">\n  <body><main id="app"></main></body>\n</html>' },
      { path: 'src/styles.css', role: 'استایل، کنتراست، فاصله و چیدمان موبایل', code: '.order-card { padding: 16px; border: 1px solid #D3DBD5; }' },
      { path: 'src/main.js', role: 'رفتار تعاملی صفحه روی مرورگر (با داده نمونه)', code: 'console.log("پیش‌نمایش نمایشی داشبورد آماده شد");' },
      { path: '.gitignore', role: 'مستثنی کردن پوشه‌های سنگین و کلیدهای .env از Git', code: 'node_modules/\ndist/\n.env\n.env.*' },
    ];
    let selected = 0;
    let running = false;
    const render = () => {
      ctx.controls.textContent = '';
      files.forEach((f, i) => ctx.controls.append(makeBtn(f.path, i === selected && !running, () => { selected = i; running = false; render(); })));
      ctx.controls.append(makeBtn('▶ اجرای مجازی (npm run dev)', running, () => { running = true; render(); }));
      ctx.stage.textContent = '';
      if (running) {
        ctx.stage.append(
          el('div', { class: 'code-panel' },
            el('div', { class: 'code-panel-bar' }, el('span', {}, 'خروجی شبیه‌سازی‌شده ترمینال (بدون اتصال به سیستم شما)')),
            el('pre', {}, '$ npm run dev\nVITE ready in 240 ms\n➜ Local: http://localhost:5173/ (شبیه‌سازی نمایشی)'),
          ),
          el('div', { style: 'margin-top:12px; padding:12px; border:1px solid var(--accent-forest); border-radius:8px; background:var(--accent-mint);' },
            el('strong', {}, 'نمای شبیه‌سازی localhost: '), 'داشبورد نمونه کارخانه بدون خطای Console باز شد. این خروجی صرفاً شبیه‌سازی داخل کتابچه است.'),
        );
        setWhy(ctx, 'در کار واقعی، دستور npm run dev سرور محلی می‌سازد؛ اما اینجا برای امنیت فقط نتیجه شبیه‌سازی‌شده را می‌بینید.');
      } else {
        const f = files[selected];
        ctx.stage.append(
          el('p', {}, el('strong', {}, `نقش ${f.path}: `), f.role),
          el('div', { class: 'code-panel', style: 'margin-top:10px;' },
            el('pre', {}, f.code),
          ),
        );
        setWhy(ctx, `فایل ${f.path} یک وظیفه مشخص در پروژه دارد و محتوای آن برای مطالعه و درک ساختار نمایش داده شده است.`);
      }
    };
    ctx.resetBtn?.addEventListener('click', () => { selected = 0; running = false; render(); });
    render();
  },

  'demo-10': (ctx) => {
    let step = 0; // 0: initial, 1: edited, 2: staged, 3: committed, 4: pushed
    const info = [
      { msg: 'وضعیت اولیه: هر سه محیط هم‌ترازند.', why: 'هنوز هیچ تغییری در دکمه ثبت سفارش ایجاد نشده است.' },
      { msg: 'تغییر محلی: رنگ دکمه ثبت تغییر کرد (فقط در پوشه کاری شما).', why: 'تغییر فقط با Ctrl+S ذخیره شده؛ Git هنوز آن را ثبت نکرده است.' },
      { msg: 'Stage (git add): فایل انتخاب و با git diff --cached بازبینی شد.', why: 'تغییر در سبد آماده ثبت قرار گرفت اما هنوز Commit ثبت نشده.' },
      { msg: 'Commit (git commit): یک نقطه تاریخچه با پیام روشن روی سیستم شما ثبت شد.', why: 'تاریخچه محلی تغییر ثبت شد، اما همکار در GitHub هنوز آن را نمی‌بیند.' },
      { msg: 'Push (git push): تغییر ثبت‌شده به مخزن آنلاین GitHub ارسال شد.', why: 'اکنون کد در مخزن آنلاین نیز قابل مشاهده و بررسی توسط ناظر است.' },
    ];
    const render = () => {
      ctx.controls.textContent = '';
      ctx.controls.append(
        makeBtn('۱. تغییر دکمه', step >= 1, () => { step = 1; render(); }),
        makeBtn('۲. Stage (add)', step >= 2, () => { step = 2; render(); }),
        makeBtn('۳. Commit', step >= 3, () => { step = 3; render(); }),
        makeBtn('۴. Push به GitHub', step >= 4, () => { step = 4; render(); }),
      );
      ctx.stage.textContent = '';
      const grid = el('div', { style: 'display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:10px;' },
        el('div', { style: `padding:12px; border-radius:8px; border:1px solid var(--border-strong); background:${step >= 1 ? 'var(--status-warning-bg)' : 'var(--bg-paper)'};` },
          el('strong', {}, 'پوشه کاری محلی'), el('p', { style: 'font-size:0.875rem; margin-top:4px;' }, step === 1 ? 'تغییر ثبت‌نشده دارد' : step >= 2 ? 'تغییر برای ثبت انتخاب شد' : 'بدون تغییر تازه')),
        el('div', { style: `padding:12px; border-radius:8px; border:1px solid var(--border-strong); background:${step >= 3 ? 'var(--status-info-bg)' : 'var(--bg-paper)'};` },
          el('strong', {}, 'تاریخچه Git محلی'), el('p', { style: 'font-size:0.875rem; margin-top:4px;' }, step >= 3 ? 'Commit جدید ثبت شد' : 'هنوز Commit جدیدی ندارد')),
        el('div', { style: `padding:12px; border-radius:8px; border:1px solid var(--border-strong); background:${step >= 4 ? 'var(--accent-mint)' : 'var(--bg-paper)'};` },
          el('strong', {}, 'مخزن آنلاین GitHub'), el('p', { style: 'font-size:0.875rem; margin-top:4px;' }, step >= 4 ? 'تغییر دریافت و همگام شد' : 'هنوز نسخه قبلی است')),
      );
      ctx.stage.append(el('p', { style: 'margin-bottom:10px; font-weight:600;' }, info[step].msg), grid);
      setWhy(ctx, info[step].why);
    };
    ctx.resetBtn?.addEventListener('click', () => { step = 0; render(); });
    render();
  },
};
