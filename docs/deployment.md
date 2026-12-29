# راهنمای استقرار و تنظیم مسیر (Deployment)

پروژه **AI Information** کاملاً به‌صورت استاتیک (`output: 'static'` در Astro) ساخته می‌شود؛ بنابراین هیچ سرور Node در زمان بازدید کاربر یا پایگاه داده زنده نیاز ندارد و روی **GitHub Pages**، **Cloudflare Pages** و **Vercel** قابل میزبانی است.

## ۱. تنظیم Base Path
در فایل `astro.config.mjs` مقدار `base` از متغیر محیطی `SITE_BASE` خوانده می‌شود:
- **حالت GitHub Pages** (زیرمسیر مخزن): `SITE_BASE=/AI-Information/`
- **حالت Root Domain / Vercel / Cloudflare Pages**: `SITE_BASE=/` (مقدار پیش‌فرض در اجرای محلی)

تنظیم `trailingSlash: 'always'` و `build.format: 'directory'` تضمین می‌کند هر مسیر به صورت پوشه + `index.html` ساخته شود (مثلاً `dist/learn/00-start/index.html`) و هنگام Refresh یا باز کردن لینک مستقیم در هر سه میزبان، خطای 404 رخ ندهد.

## ۲. دستور ساخت برای هر بستر
```bash
# ساخت استاندارد برای دامنه ریشه (Vercel / Cloudflare Pages)
npm run build

# ساخت اختصاصی برای زیرمسیر GitHub Pages (/AI-Information/)
npm run build:gh-pages
```

## ۳. گردش‌کار خودکار GitHub Pages
فایل `.github/workflows/deploy.yml` در مخزن قرار دارد تا در صورت فعال بودن **GitHub Pages → Source: GitHub Actions** از شاخه `main`:
1. `npm ci` اجرا شود.
2. `npm run validate` ساختار داده‌ها، شمارش ۹۴ منبع و پوشش فصل‌ها را راستی‌آزمایی کند.
3. سایت با `SITE_BASE=/AI-Information/` ساخته و منتشر شود.

## ۴. نکات امنیتی انتشار و دامنه
- عمومی بودن مخزن GitHub به‌معنای انتشار خودکار روی دامنه سفارشی یا اتصال سرویس دیگر نیست؛ تغییر DNS، خرید دامنه یا ایجاد پروژه میزبانی خارجی فقط پس از تصمیم و تأیید صاحب مخزن انجام می‌شود.
- این کتابچه هیچ Secret، توکن یا متغیر محیطی محرمانه برای Build یا اجرا نیاز ندارد.
