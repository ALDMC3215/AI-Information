# AI Information — از ایده تا محصول با هوش مصنوعی

راهنمای تصویری، ساختاریافته و تعاملی فارسی برای یادگیری اصول طراحی، ساخت، نسخه‌بندی، انتشار و نظارت بر محصولات وب و ابزارهای هوشمند — ویژه مدیران کسب‌وکار، صاحبان صنایع و افراد بدون سابقه برنامه‌نویسی.

**تهیه و آموزش:** علی فرقانی  
**معماری انتخابی:** Astro + TypeScript + React 19 + Motion 12 به‌صورت Static-first (بدون نیاز به سرور زنده، دیتابیس یا ردیابی). هر ۵ ماژول، ۱۹ فصل و ۶۸ درس مستقل آکادمی به‌عنوان صفحات HTML سریع و مستقل ساخته می‌شوند و تنها بخش‌های هدایت پیشرفت و ارزیابی با Islandهای سبک React هیدراته می‌شوند؛ کاملاً سازگار با GitHub Pages، Vercel و Cloudflare Pages.

## پیش‌نیاز و اجرای محلی
- **Node.js**: نسخه `>= 22.23.4`

```bash
# نصب وابستگی‌ها
npm ci

# اجرای سرور محلی توسعه (http://localhost:4321/)
npm run dev

# اعتبارسنجی محتوا، شمارش ۹۴ منبع و نبود اطلاعات حساس
npm run validate

# اجرای تست‌های واحد
npm test

# ساخت نسخه استاتیک برای دامنه ریشه (Vercel / Cloudflare Pages)
npm run build

# ساخت نسخه استاتیک برای زیرمسیر GitHub Pages (/AI-Information/)
npm run build:gh-pages
```

## ساختار پروژه
```text
AI-Information/
  astro.config.mjs       # تنظیم site و SITE_BASE (/ یا /AI-Information/)
  public/
    fonts/               # فونت‌های محلی Vazirmatn Variable و JetBrains Mono (مجوز OFL-1.1)
    favicon.svg
  src/
    components/          # اجزای مشترک آکادمی، Islandهای تعاملی (React/Motion/React Bits)، نمودارهای SVG و ۲۲ دمو
    content/chapters/    # متن کامل ۱۹ فصل (۰ تا ۱۸) و ۶۸ درس در ۵ ماژول
    data/                # ساختار دوره و ماژول‌ها، ۱۳۶ پرسش ارزیابی، manifest ۹۴ منبع، واژه‌نامه و قالب‌های پرامپت
    layouts/             # چیدمان کتابچه فارسی RTL، سایدبار پیشرفت‌محور، جستجو و چاپ
    pages/               # صفحه خانه، ۵ خلاصه ماژول، ۱۹ نمای فصل، ۶۸ صفحه مستقل درس، /resources/، /glossary/ و /executive-review/
    scripts/             # منطق امن تعاملات مرورگر، گام‌شمار نمودار SVG، جستجوی نرمال‌سازی‌شده و فیلتر منابع
    styles/              # توکن‌های طراحی، تایپوگرافی، چیدمان واکنش‌گرا و استایل چاپ A4
    utils/               # وضعیت نسخه‌بندی‌شده پیشرفت یادگیری (localStorage)، نرمال‌سازی فارسی/عربی و مسیرهای پایه
  docs/                  # ممیزی UX، پوشش منابع، ایمنی داده، سیستم طراحی، استقرار و گزارش QA
  scripts/               # اسکریپت اعتبارسنجی محتوا (validate-content.mjs)
  tests/                 # تست‌های خودکار ساختار و نرمال‌سازی
```

## افزودن فصل یا منبع جدید
- **افزودن منبع به کتابخانه**: یک رکورد مطابق ساختار تایپ `ResourceRecord` به `src/data/resource-library.json` اضافه کنید (لینک‌های شخصی یا حاوی پارامتر ردیابی هرگز ثبت نشوند) و سپس `npm run validate` را اجرا کنید.
- **ویرایش یا افزودن درس/فصل**: محتوای فصل‌ها داده‌محور است و در فایل‌های `src/content/chapters/part*.ts` نگهداری می‌شود؛ کامپوننت‌های نمایشی و سایدبار به‌صورت خودکار به‌روز می‌شوند.

## استقرار (Deploy)
- نسخه عمومی روی **[Cloudflare Pages](https://ai-information-academy.pages.dev/)** میزبانی می‌شود. شاخه `main` با Git integration به Cloudflare متصل است و انتشار خودکار بعد از Push انجام می‌شود.
- تنظیمات تولید Cloudflare: `NODE_VERSION=22.23.4`، `SITE_BASE=/`، `SITE_URL=https://ai-information-academy.pages.dev`، فرمان `npm run build` و پوشه خروجی `dist/`.
- گردش‌کار `.github/workflows/deploy.yml` فقط اعتبارسنجی محتوا و Build را اجرا و Artifact را ذخیره می‌کند؛ GitHub Pages مقصد انتشار نیست. برای انتقال احتمالی به GitHub Pages در آینده، فرمان ساخت جداگانه همچنان در پروژه باقی مانده است.
- تمام داده‌ها و مثال‌های کارخانه در این کتابچه ساختگی هستند. مستندات تکمیلی در پوشه [`docs/`](./docs/) موجود است.
