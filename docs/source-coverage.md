# ماتریس پوشش منابع (Source Coverage Matrix)

این سند پوشش کامل مفاهیم چهار فایل مرجع محلی را در ساختار **۱۹ فصل (۰ تا ۱۸)** کتابچه **AI Information** نشان می‌دهد. فایل‌های اصلی بدون تغییر روی سیستم باقی مانده‌اند و هیچ لینک خصوصی یا شناسه شخصی از آن‌ها به مخزن عمومی منتقل نشده است.

| منبع پاک‌سازی‌شده | مفهوم / محتوای کلیدی | فصل مقصد | وضعیت پوشش |
| --- | --- | --- | --- |
| `source-web-ai-map` | تعریف Vibe Coding، شروع مرحله‌ای بدون حفظ کردن دستورات | فصل ۰ | پوشش کامل و بسط‌یافته |
| `source-web-ai-map` | نقش‌های سه‌گانه Front-end، Back-end و API + عدم نیاز هر صفحه به سرور | فصل ۲ | پوشش کامل + دمو تعاملی |
| `source-web-ai-map` | تفکیک HTML (ساختار)، CSS (ظاهر) و JavaScript (رفتار) | فصل ۳ | پوشش کامل + دمو سه‌حالته و Box Model |
| `source-web-ai-map` | تفاوت زبان، ماژول، کتابخانه، فریم‌ورک و Runtime (React, TS, Next, Nest, Node, Three, Anime) | فصل ۴ | پوشش کامل + جدول و دمو تصمیم‌گیری |
| `source-web-ai-map` | مقایسه ابزارهای AI (Google AI Studio, Antigravity, Codex, Claude, Cursor, Webflow, Lovable) و IDE در برابر CLI | فصل ۵ | پوشش کامل + ماتریس دسترسی |
| `source-web-ai-map` | نمونه ویرایش ساده، چک‌لیست شروعی و ۳ سؤال تمرینی بدون ارسال داده | فصل ۰، ۳، ۸ و آزمون پایان فصل‌ها | بازطراحی به‌عنوان دموهای امن از پیش ساخته‌شده (بدون Playground آزاد ناامن) |
| `source-github-guide` | تعریف Git (حافظه محلی) در برابر GitHub (میزبان کد) و تفاوت با اجرای سایت | فصل ۹ و ۱۱ | پوشش کامل + دمو چرخه |
| `source-github-guide` | ۱۰ واژه پایه: Repository, Stage/Add, Commit, Push, Pull, Clone, Branch, PR, Merge, Remote/origin | فصل ۹ و ۱۰ | پوشش کامل + واژه‌نامه |
| `source-github-guide` | نصب Git روی Windows، 2FA، `git config user.name/email`، `.gitignore` و محافظت فایل‌های حساس | فصل ۹ و ۱۷ | پوشش کامل + هشدار چرخش کلید |
| `source-github-guide` | ساخت Repository خالی، بررسی `git status` و `git diff --cached` پیش از Commit اول و Push ایمن | فصل ۹ | پوشش کامل + دستورهای خواندنی |
| `source-github-guide` | چرخه روزمره (`git pull --ff-only`)، Branch جدا (`fix/dashboard-ui`)، PR، Review و Merge | فصل ۱۰ | پوشش کامل + دمو نمودار شاخه و PR |
| `source-github-guide` | اتصال GitHub به Vercel، محیط Variables، Preview در برابر Production و خطایابی رایج Git | فصل ۱۰ و ۱۱ | پوشش کامل + دمو Build و Deploy |
| `source-github-guide` | چک‌لیست راه‌اندازی، خطاهای `origin exists`, `non-fast-forward`, `git revert` و لینک‌های رسمی | فصل ۹، ۱۰ و ۱۷ | پوشش کامل + دمو QA |
| `source-dudly-workflow` | نقش‌های ۴گانه: مالک محصول (تصمیم)، ناظر AI (تحلیل/پرامپت/QA)، Notion (تسک/تصمیم)، Antigravity (کد) | فصل ۱۵ و ۱۶ | پوشش کامل به‌صورت مطالعه موردی آموزشی |
| `source-dudly-workflow` | چرخه ۶ مرحله‌ای `Plan → Develop → Review → Decision → Release → Monitor` و مسیر برگشت اصلاح | فصل ۱۶ | پوشش کامل + دمو تعاملی ۶ مرحله |
| `source-dudly-workflow` | تفکیک مسیر توسعه کد (`Git/GitHub/Vercel`) از مسیر اجرای روزمره (`Browser ↔ App ↔ Database`) | فصل ۲ و ۱۶ | پوشش کامل + دو نمودار مجزا |
| `source-dudly-workflow` | وضعیت تاریخی مطالعه موردی (اتصال اولیه Deploy در گذشته؛ تایید نشدن اتصال عملیاتی Supabase) و مرز امنیتی RLS/Secret | فصل ۱۳ و ۱۶ | گزارش دقیق با تفکیک واقعیت و معماری هدف |
| `source-dudly-workflow` | GitHub ≠ دیتابیس؛ مسیر مستقل Migration، Backup و آزمایش داده ساختگی پیش از داده مالی واقعی | فصل ۱۳ و ۱۶ | پوشش کامل + دمو CRUD و RLS |
| `source-bookmarks-report` | تمام ۹۴ رکورد منبع با تفکیک ۴ دسته اصلی: `AI (52)`، `Design > Hub (35)`، `Motion AI (4)`، `3D websites (3)` | فصل ۱۸ و `/resources/` | پوشش کامل در manifest و فیلتر تعاملی |
| `source-bookmarks-report` | پاک‌سازی شناسه‌های شخصی، پارامترهای تبلیغاتی، تذکر حقوق استفاده واترمارک/دانلودر و حفظ ابزارهای تخصصی در دسته جدا | فصل ۶، ۷ و ۱۸ | پوشش کامل و مستندشده در `data-safety.md` |

## تکمیل مفاهیم مکمل خارج از منابع اولیه
مباحث زیر برای تبدیل کتابچه به مسیر یادگیری جامع از سطح صفر تا کنترل محصول اضافه و با مستندات رسمی روز تطبیق داده شده‌اند:
- **فصل ۱**: فایل، پوشه، پسوند، `localhost`، URL، HTTP/HTTPS، DevTools و Cache.
- **فصل ۶**: چارچوب ۱۰ جزئی بریف اجرایی پرامپت و امنیت Prompt Injection.
- **فصل ۷**: قرارداد ۵ ثانیه اول، Box Model پیشرفته، سیستم طراحی، Token و کار مفهومی با Figma.
- **فصل ۱۲**: ساختار HTTP API، Status Codeها (`200/401/403/404/429/500`)، CORS، Rate Limit و تفکیک کلید سرور/مرورگر.
- **فصل ۱۳**: مفاهیم جدول، کلید اصلی/خارجی، SQL خواندنی، RLS و تفکیک کلیدهای جاری Supabase (`sb_publishable_...` در برابر `sb_secret_...` و معادل‌های پیشین `anon`/`service_role`).
- **فصل ۱۴**: ساختار ایجنت، ابزار مجاز، RAG، کنترل خطای مدل و توقف برای تأیید انسانی.
- **فصل ۱۷**: چک‌لیست جامع کنترل کیفیت، عیب‌یابی نشت کلید و دسترسی‌پذیری.
