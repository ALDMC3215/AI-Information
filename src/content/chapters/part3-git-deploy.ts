import type { ChapterData } from '../../data/types';

export const PART_3_CHAPTERS: ChapterData[] = [
  {
    number: 8,
    numberFa: '۸',
    slug: '08-first-local-project',
    partId: 'part-3',
    title: 'از ایده تا اولین پروژه محلی',
    subtitle: 'ساختار پوشه پروژه، تفاوت MVP و Prototype، اجرای محلی روی localhost و رفع خطاهای رایج شروع',
    level: 'کاربردی',
    prerequisite: 'فصل ۱ تا ۷',
    readingMinutes: 13,
    factoryThread: 'می‌خواهیم یک نسخه کوچک قابل‌تست از فهرست سفارش‌های نمونه کارخانه را در IDE باز کنیم، روی سیستم خودمان اجرا بگیریم و پیام‌های کنسول را ببینیم.',
    executiveSummary: {
      keyIdea: 'اولین پروژه را کوچک، قابل‌تست و با **داده نمونه** در پوشه‌ای تمیز بسازید؛ با `npm run dev` پیش‌نمایش محلی بگیرید و قبل از اشتراک، خطای Console و خروجی `npm run build` را چک کنید.',
      takeaways: [
        'تفاوت **Prototype** (نمونه آزمایشی برای تست ایده)، **MVP** (کوچک‌ترین محصول قابل استفاده واقعی) و **Production** (نسخه نهایی پایدار و امن).',
        'پیش از اجرای دستور `npm run dev` مطمئن شوید ترمینال دقیقاً داخل ریشه پوشه پروژه (جایی که `package.json` هست) باز شده باشد.',
        'بیشتر خطاهای شروع ناشی از ۴ چیزند: پوشه اشتباه، نصب نبودن Node.js، اجرا نشدن `npm install` یا پر بودن پورت قبلی.',
      ],
      managerAction: 'اولین هدف واقعی را کوچک انتخاب کنید (مثلاً صفحه معرفی کارخانه یا جدول سفارش‌های نمونه)، نه هم‌زمان ۱۰ ماژول پیچیده.',
      skipTodayNote: 'در محیط کتابچه نیازی به نصب چیزی نیست؛ در دموی تعاملی می‌توانید پوشه فایل‌ها و اجرای شبیه‌سازی‌شده `localhost` را امن ببینید.',
    },
    lessons: [
      {
        id: 'mvp-vs-prototype-vs-production',
        number: '۸.۱',
        title: 'انتخاب مسئله کوچک قابل‌تست؛ تفاوت Prototype، MVP و Production',
        question: 'از کجا شروع کنیم که هم انگیزه بماند و هم پروژه نیمه‌کاره رها نشود؟',
        situation: 'می‌خواهید پروژه کارخانه را شروع کنید و بین دو گزینه مردد هستید: سیستم جامع حسابداری و انبارداری یا صفحه فهرست سفارش‌های نمونه روزانه.',
        problemSolved: 'ارزش شروع با یک مسئله کوچک و مرز واضح میان Prototype، MVP و Production را روشن می‌کند.',
        shortDefinitions: [
          { term: 'Prototype', summary: 'نمونه نمایشی سریع برای آزمایش ظاهر و مسیر کار با داده فرضی، بدون اتصال واقعی و آماده نیست برای استفاده تیمی.' },
          { term: 'MVP (حداقل محصول قابل استفاده)', summary: 'ساده‌ترین نسخه کامل که یک مشکل واقعی را واقعاً حل می‌کند و قابل آزمایش نزد کاربران محدود است.' },
          { term: 'Production', summary: 'محصول مستقرشده نهایی با امنیت کامل، پشتیبان‌گیری، کنترل دسترسی و نگهداری مستمر.' },
        ],
        comparisonTable: {
          caption: 'مقایسه سه‌گانه مراحل بلوغ محصول',
          headers: ['مرحله', 'هدف اصلی', 'نوع داده', 'آماده استفاده عمومی/مالی؟'],
          rows: [
            ['Prototype', 'دیدن ظاهر، کشف ابهام‌ها و تایید چیدمان', 'داده نمونه ساختگی', 'خیر — فقط نمایشی و آزمایشی'],
            ['MVP', 'حل یک نیاز کلیدی با کمترین امکانات کامل', 'داده تست و سپس محدود با کنترل کامل', 'فقط با تست امنیت و مجوز'],
            ['Production', 'بهره‌برداری روزمره پایدار و امن', 'داده واقعی با دسترسی کنترل‌شده', 'بله — پس از QA کامل'],
          ],
        },
        analogyAndTechnical: [
          {
            analogyTitle: 'تشبیه کارخانه: خط آزمایشی تولید یک کیسه آرد در برابر بهره‌برداری کامل',
            analogy: 'پیش از بستن قرارداد سالانه با صد مشتری، ابتدا خط نمونه را با ۱۰۰ کیلو گندم تست می‌کنید (`Prototype`)، سپس با یک نوع آرد پرفروش تحویل واقعی محدود می‌دهید (`MVP`) و بعد با کنترل کیفیت کامل کل شیفت‌ها را راه‌اندازی می‌کنید (`Production`).',
            technicalTitle: 'انتخاب اولین مسئله کوچک',
            technical: 'بهترین نقطه شروع یکی از این دو است: صفحه معرفی واحد صنعتی (بدون Back-end) یا فهرست سفارش‌های نمونه کارخانه با فیلتر ساده. در هر دو مورد نتیجه در یک روز قابل مشاهده و لمس است.',
          },
        ],
        commonMistake: {
          misconception: 'یا باید کل سیستم جامع کارخانه را از روز اول با هم بسازیم یا ارزشی ندارد.',
          reality: 'پروژه‌های عظیم در شروع بدون سابقه تجربه، پیچیده، پرخطا و غیرقابل تست می‌شوند.',
          why: 'شروع کوچک به شما فرصت می‌دهد چرخه واقعی توسعه، تست و انتشار را با هزینه نزدیک به صفر یاد بگیرید.',
        },
        successCriterion: 'بتوانید یک هدف کوچک قابل‌سنجش برای اولین تمرین خود تعریف کنید که در یک یا دو صفحه نمایش خلاصه شود.',
        nextConnection: {
          refs: [
            { label: 'مستندات شروع ساختار پروژه در Vite', url: 'https://vite.dev/guide/' },
          ],
          bridgeToNext: 'اکنون در محیط IDE پوشه پروژه را باز می‌کنیم و ساختار فایل یک پروژه ساده را با پروژه Vite/Next.js مقایسه می‌کنیم.',
        },
      },
      {
        id: 'folder-structure-and-ide-demo',
        number: '۸.۲',
        title: 'ساختار پوشه پروژه در IDE: پروژه ساده در برابر Vite / Next.js',
        question: 'وقتی یک پروژه مدرن را در Antigravity باز می‌کنیم، این همه پوشه و فایل برای چیست؟',
        situation: 'پوشه پروژه را باز می‌کنید و فایل‌هایی مثل `package.json`، `src/`، `public/`، `.gitignore` و `.env.example` می‌بینید.',
        problemSolved: 'ترس از درخت فایل‌های پروژه را از بین می‌برد و در دموی ۰۹ به شما اجازه می‌دهد فایل‌ها را امن کلیک و بررسی کنید.',
        demoId: 'demo-09',
        analogyAndTechnical: [
          {
            analogyTitle: 'مقایسه پوشه ساده استاتیک با پروژه فریم‌ورکی',
            analogy: 'در پوشه ساده استاتیک، معمولاً فقط `index.html`، `style.css` و `script.js` کنار هم هستند. اما در پروژه `Vite` یا `Next.js`، فایل‌های قابل ویرایش داخل پوشه `src/` (کوتاه‌شده Source)، فایل‌های ثابت مثل تصاویر و فونت داخل `public/` و اطلاعات نصب ابزارها در `package.json` قرار می‌گیرند.',
            technicalTitle: 'نکته امنیتی دمو و محیط واقعی',
            technical: 'دموی ۰۹ بالا یک **شبیه‌سازی کاملاً امن در مرورگر** است: هیچ فایل واقعی را روی سیستم شما تغییر نمی‌دهد و به `localhost` سیستم شما متصل نمی‌شود؛ هدف آن تمرین شناخت پوشه و خروجی اجراست.',
          },
        ],
        commonMistake: {
          misconception: 'جستجوی فایل نهایی قابل انتشار در ریشه پروژه هنگام کار با Vite یا Next.js و تغییر دستی فایل‌های داخل پوشه خروجی `dist/` یا `.next/`.',
          reality: 'تغییرات همیشه در پوشه `src/` یا `app/` انجام می‌شوند؛ پوشه‌های `dist/` و `.next/` هنگام `build` خودکار بازنویسی می‌شوند.',
          why: 'تغییر مستقیم خروجی بیلد در مرحله بعدی ساخت کاملاً پاک می‌شود.',
        },
        successCriterion: 'در دموی ۰۹ روی هر ۶ فایل درخت پروژه کلیک کنید، نقش هر یک را بخوانید و دکمه «اجرای مجازی» را بزنید.',
        nextConnection: {
          refs: [
            { label: 'ساختار پروژه Next.js', url: 'https://nextjs.org/docs/app/getting-started/project-structure' },
          ],
          bridgeToNext: 'اکنون معنای دقیق سه دستور پرکاربرد `npm install`، `npm run dev` و `npm run build` را بررسی می‌کنیم.',
        },
      },
      {
        id: 'npm-commands-and-preview',
        number: '۸.۳',
        title: 'هدف `npm install`، `npm run dev` و `npm run build` و تست محلی',
        question: 'چرا در پروژه‌های جاوااسکریپت همیشه سه دستور مشابه تکرار می‌شوند و آیا همیشه لازم‌اند؟',
        situation: 'در فایل راهنمای پروژه نوشته شده ابتدا بسته‌ها را نصب کنید، سپس سرور محلی را بالا بیاورید و پیش از تحویل Build بگیرید.',
        problemSolved: 'دلیل وجود هر دستور را توضیح می‌دهد و یادآوری می‌کند فقط اگر پروژه بر پایه Node/npm باشد این دستورها اجرا می‌شوند (پروژه تک‌فایل HTML ساده به آن‌ها نیاز ندارد).',
        shortDefinitions: [
          { term: 'npm install (یا npm ci)', summary: 'کتابخانه‌های تعریف‌شده در `package.json` را دانلود و در `node_modules` آماده می‌کند (فقط در پروژه‌های دارای `package.json`).' },
          { term: 'npm run dev', summary: 'سرور آزمایشی محلی (`localhost`) را برای مشاهده فوری تغییرات در مرورگر روشن می‌کند.' },
          { term: 'npm run build', summary: 'کل پروژه را برای انتشار آماده، فشرده و از نظر خطاهای ساختار/نوع بررسی می‌کند.' },
        ],
        codeExample: {
          title: 'توالی استاندارد تست محلی در یک پروژه Node.js / Vite / Next.js',
          lang: 'bash',
          code: `# ۱. اطمینان از قرار داشتن در ریشه پروژه (جایی که package.json هست)
npm install
# ۲. اجرای سرور آزمایشی محلی برای دیدن ظاهر و تست تعامل‌ها
npm run dev
# ۳. پیش از ارسال به GitHub، آزمایش ساخت نسخه نهایی بدون خطا
npm run build`,
          lineNotes: [
            'این دستورها فقط برای پروژه‌هایی اجرا می‌شوند که فایل `package.json` و اسکریپت‌های مربوطه را دارند.',
            'در پروژه‌های ساده HTML/CSS/JS بدون وابستگی، باز کردن با یک سرور محلی سبک یا پیش‌نمایش ساده کافی است.',
            'هنگام اجرای `npm run dev` پیام خطای قرمز در ترمینال و در تب `Console` مرورگر را بررسی کنید.',
          ],
        },
        commonMistake: {
          misconception: 'فرض اینکه اگر `npm run dev` صفحه را نشان داد، پس پروژه قطعاً برای انتشار هم بدون خطا Build می‌شود.',
          reality: 'حالت `dev` بسیاری از بررسی‌های سخت‌گیرانه را به تعویق می‌اندازد تا سرعت بالا باشد؛ بررسی نهایی فقط با `npm run build` مشخص می‌شود.',
          why: 'سرویس میزبانی در مرحله Deploy دقیقاً دستور `build` را اجرا می‌کند.',
        },
        successCriterion: 'بدانید قبل از گزارش اتمام کار به ناظر، چه پیام‌هایی باید در ترمینال (`build` موفق) و در مرورگر (`Console` بدون خطا) بررسی شوند.',
        nextConnection: {
          refs: [
            { label: 'راهنمای خط فرمان npm', url: 'https://docs.npmjs.com/cli/v10/commands/npm-install' },
          ],
          bridgeToNext: 'وقتی در شروع اجرای پروژه به خطا می‌خوریم، پنج خطای رایج کدام‌ها هستند و چطور سریع تشخیص دهیم؟',
        },
      },
      {
        id: 'common-local-errors',
        number: '۸.۴',
        title: 'چرخه اصلاح کوچک با AI و ۵ خطای رایج اجرای محلی',
        question: 'اگر دستور را زدم و ارور داد، از کجا بفهمم پوشه غلط است، Node نیست یا پورت مشغول است؟',
        situation: 'ترمینال خطای `ENOENT: no such file or directory, open ".../package.json"` یا `Port 4321 is in use` می‌دهد.',
        problemSolved: 'جدول عیب‌یابی سریع ۵ خطای کلاسیک اجرای محلی را همراه با دلیل دقیق ارائه می‌دهد تا بدون ترس مشکل را به ایجنت یا همکار گزارش دهید.',
        comparisonTable: {
          caption: '۵ خطای متداول هنگام اجرای محلی پروژه',
          headers: ['نشانه / پیام خطا', 'علت واقعی', 'راه‌حل امن و درست'],
          rows: [
            ['نبود `package.json` (`ENOENT`)', 'ترمینال داخل پوشه اشتباه (مثلاً یک پوشه بالاتر) باز شده است', 'رفتن به پوشه اصلی پروژه با `cd` که فایل `package.json` داخلش هست'],
            ['خطای نشناختن دستور `node` یا `npm`', 'نرم‌افزار `Node.js` روی سیستم نصب نیست یا پس از نصب ترمینال بسته و باز نشده', 'نصب نسخه رسمی LTS از `nodejs.org` و باز کردن پنجره جدید ترمینال'],
            ['خطای `Cannot find module`', 'وابستگی‌ها هنوز نصب نشده‌اند یا ناقص‌اند', 'اجرای `npm install` در ریشه پروژه با اتصال اینترنت'],
            ['خطای `Missing script: "dev"`', 'در `package.json` نام اسکریپت فرق دارد (مثلاً `start` است نه `dev`)', 'خواندن بخش `"scripts"` در `package.json` پیش از اجرا'],
            ['پیام `Port is already in use`', 'یک برنامه یا پنجره قبلی هنوز روی همان شماره پورت در حال اجراست', 'بستن اجرای قبلی یا استفاده از پورت پیشنهادی جدید که ترمینال اعلام می‌کند'],
          ],
        },
        analogyAndTechnical: [
          {
            analogyTitle: 'چرخه اصلاح کوچک با نظارت انسانی',
            analogy: 'پس از دیدن نسخه روی `localhost`، تغییر کوچک بعدی را خودتان تشخیص می‌دهید (مثلاً «ستون تاریخ خوانا نیست»)، در بریف به Antigravity می‌دهید، تغییر را در صفحه محلی بازبینی می‌کنید و اگر درست بود به مرحله ثبت نسخه می‌روید.',
            technicalTitle: 'در محیط‌های ویندوز به سیاست اجرای اسکریپت دقت کنید',
            technical: 'گاهی در PowerShell ویندوز اجرای `npm` با پیام محدودیت اسکریپت (`ExecutionPolicy`) مواجه می‌شود که معمولاً با اجرای `npm.cmd` یا استفاده از Git Bash / CMD به‌راحتی و بدون تغییر خطرناک تنظیمات امنیتی کل سیستم حل می‌شود.',
          },
        ],
        commonMistake: {
          misconception: 'پاک کردن کل پروژه و شروع از صفر به محض دیدن اولین خطای قرمز در ترمینال.',
          reality: '۹۵٪ خطاهای اولیه با خواندن خط اول پیام خطا (پوشه اشتباه یا نصب نبودن پکیج) در کمتر از یک دقیقه حل می‌شوند.',
          why: 'خواندن خطا به‌جای ترس از رنگ قرمز، بزرگ‌ترین جهش در اعتمادبه‌نفس شماست.',
        },
        successCriterion: 'بتوانید در جدول بالا علت خطای `package.json` نبودن یا مشغول بودن پورت را تشخیص دهید.',
        nextConnection: {
          refs: [
            { label: 'سایت رسمی Node.js', url: 'https://nodejs.org' },
          ],
          bridgeToNext: 'اکنون که پروژه روی کامپیوتر ما کار می‌کند، در فصل ۹ یاد می‌گیریم چطور با Git و GitHub تاریخچه مطمئن برایش بسازیم تا هیچ زحمتی گم نشود.',
        },
      },
    ],
    quiz: [
      {
        question: 'وقتی دستور `npm run dev` خطای `Could not read package.json` می‌دهد، اولین احتمال چیست؟',
        options: [
          'اینترنت جهان قطع شده است',
          'ترمینال در پوشه اشتباهی (بیرون از پوشه اصلی پروژه) قرار دارد',
          'رنگ دکمه‌ها در CSS اشتباه نوشته شده است',
        ],
        answerIndex: 1,
        explanation: 'این خطا یعنی در پوشه‌ای که الان ترمینال باز است، فایل package.json وجود ندارد و باید وارد پوشه اصلی پروژه شوید.',
      },
      {
        question: 'چه تفاوتی بین `npm run dev` و `npm run build` وجود دارد؟',
        options: [
          'dev برای تست سریع زنده روی کامپیوتر است؛ build کل پروژه را برای انتشار نهایی بررسی و بسته‌بندی می‌کند',
          'build کدها را پاک می‌کند',
          'هر دو دقیقاً یک کار انجام می‌دهند',
        ],
        answerIndex: 0,
        explanation: 'همیشه پیش از ارسال نهایی، اجرای npm run build نشان می‌دهد آیا پروژه برای انتشار کاملاً سالم ساخته می‌شود یا نه.',
      },
    ],
    glossaryTerms: ['mvp', 'build', 'npm-package-json'],
    citations: [
      { label: 'Vite Guide', url: 'https://vite.dev/guide/' },
      { label: 'Node.js Official', url: 'https://nodejs.org' },
    ],
  },
  {
    number: 9,
    numberFa: '۹',
    slug: '09-git-github-basics',
    partId: 'part-3',
    title: 'Git و GitHub از صفر، بخش اول',
    subtitle: 'حافظه نسخه‌بندی محلی، میزبان آنلاین، تنظیم امن، .gitignore و اولین Commit و Push',
    level: 'کاربردی',
    prerequisite: 'فصل ۸ — اولین پروژه محلی',
    readingMinutes: 15,
    factoryThread: 'نمی‌خواهیم بعد از سه روز تغییر روی داشبورد نمونه کارخانه، یک کلیک اشتباه کل زحمت را خراب کند یا اطلاعات محرمانه در مخزن عمومی پخش شود.',
    executiveSummary: {
      keyIdea: '**Git** حافظه و تاریخچه تغییرات روی کامپیوتر خودتان است و **GitHub** خانه آنلاین مخزن برای نگهداری نسخه پشتیبان، بازبینی و همکاری؛ هر تغییر از سه مرحله `Stage ← Commit ← Push` می‌گذرد.',
      takeaways: [
        'تنظیم `user.name` و `user.email` فقط برای ثبت نام نویسنده در تاریخچه Commit است، نه ورود به حساب GitHub.',
        'عمومی بودن (`Public`) مخزن به‌معنای اجازه ویرایش برای همه نیست، اما **همه جهان** می‌توانند محتوای آن را بخوانند؛ پس فایل `.gitignore` و نبود Secret حیاتی است.',
        'برای پروژه موجود از قبل، ابتدا `git status` و `git remote -v` بزنید؛ `git init` و `git remote add origin` فقط در صورت نبودن انجام می‌شوند.',
      ],
      managerAction: 'پیش از زدن دستور Commit اول، همیشه `git diff --cached` را مرور کنید تا مطمئن شوید هیچ کلید API، فایل `.env` یا داده واقعی کارخانه در لیست ثبت نیست.',
      skipTodayNote: 'نیازی به کار با دستورهای پیشرفته بازنویسی تاریخچه ندارید؛ همین چرخه تمیز ثبت نسخه پایه کافی است.',
    },
    lessons: [
      {
        id: 'git-vs-github-and-vocab',
        number: '۹.۱',
        title: 'Git در برابر GitHub، سه نسخه یک فایل و واژگان پایه',
        question: 'چرا به جای ذخیره کردن فایل‌هایی با اسم «نهایی-۱»، «نهایی-۲»، «نهایی-واقعی» از Git استفاده می‌کنیم؟',
        situation: 'داشبورد نمونه کارخانه دیروز کار می‌کرد، امروز دکمه‌ای را تغییر می‌دهید و کل فرم از کار می‌افتد؛ می‌خواهید دقیقاً ببینید چه خطی عوض شده است.',
        problemSolved: 'دلیل وجود تاریخچه نسخه را نشان می‌دهد و تمام اصطلاح‌های بنیادین را بدون پیچیدگی جا می‌اندازد.',
        shortDefinitions: [
          { term: 'Git vs GitHub', summary: '`Git` ابزار نصب‌شده روی کامپیوتر است که تاریخچه تغییر فایل‌ها را ثبت می‌کند؛ `GitHub` سرویس ابری میزبان مخازن کد و همکاری تیمی است.' },
          { term: 'Repository & Remote (origin)', summary: '`Repository` (مخزن) یعنی پوشه پروژه به‌همراه تمام تاریخچه‌اش؛ `Remote` نشانی مخزن آنلاین است که نام مرسوم آن `origin` است.' },
          { term: 'Stage / Commit / Push / Pull / Clone', summary: '`Stage (add)` انتخاب تغییرات برای ثبت؛ `Commit` ثبت یک نقطه در تاریخچه محلی؛ `Push` ارسال به GitHub؛ `Pull` دریافت تغییرات آنلاین؛ `Clone` گرفتن یک کپی کامل از مخزن آنلاین.' },
        ],
        diagramId: 'svg-git-three-versions',
        analogyAndTechnical: [
          {
            analogyTitle: 'تشبیه کارخانه: دفتر ثبت تغییرات فرمولاسیون در برابر بایگانی مرکزی هلدینگ',
            analogy: 'اگر در کارخانه درصد ترکیب دو گندم تغییر کند و نتیجه خراب شود، دفتر ثبت روزانه (`Git`) با امضا و تاریخ نشان می‌دهد دیروز دقیقاً چه چیزی عوض شد تا برگردید. `GitHub` مثل بایگانی مرکزی امن است که کپی این دفترها را در ابر نگه می‌دارد تا با سوختن یک کامپیوتر از بین نروند و ناظر بتواند بررسی‌اش کند.',
            technicalTitle: 'نمایی از ۳ وضعیت یک فایل',
            technical: 'یک فایل می‌تواند سه وضعیت هم‌زمان داشته باشد: ۱) **فایل کاری روی دیسک** (نسخه‌ای که همین الان تغییر داده‌اید ولی ثبت نشده). ۲) **منطقه آماده ثبت (`Staging`)** (تغییراتی که انتخاب کرده‌اید وارد نسخه بعدی شوند). ۳) **تاریخچه ثبت‌شده (`Commit`)** روی سیستم و در صورت `Push` روی GitHub.',
          },
        ],
        commonMistake: {
          misconception: 'تا وقتی فایلی را ذخیره (`Ctrl+S`) کردم یعنی در GitHub هم ثبت شده است.',
          reality: 'ذخیره در ویرایشگر فقط فایل روی هارد شما را عوض می‌کند؛ بدون `add ← commit ← push` هیچ چیزی به تاریخچه Git یا GitHub نرفته است.',
          why: 'جداسازی ذخیره لحظه‌ای از ثبت تاریخچه به شما فرصت می‌دهد کار نیمه‌تمام را آزمایش و بعد تمیز ثبت کنید.',
        },
        successCriterion: 'بتوانید در نمودار سه‌نسخه‌ای بالا تفاوت «تغییر در پوشه محلی»، «ثبت Commit» و «ارسال به GitHub» را توضیح دهید.',
        nextConnection: {
          refs: [
            { label: 'مستندات شروع کار با GitHub', url: 'https://docs.github.com/en/get-started' },
          ],
          bridgeToNext: 'پیش از اولین آپلود، حساب، نصب Git روی ویندوز و تنظیمات هویتی را به‌صورت ایمن آماده می‌کنیم.',
        },
      },
      {
        id: 'setup-2fa-git-windows',
        number: '۹.۲',
        title: 'آماده‌سازی امن: حساب GitHub، 2FA، نصب Git روی ویندوز و تنظیم نویسنده',
        question: 'هنگام نصب Git نام و ایمیل خودمان را کجا می‌زنیم و آیا همان رمز ورود حساب است؟',
        situation: 'برای اولین بار روی ویندوز می‌خواهید Git را نصب و به GitHub متصل کنید.',
        problemSolved: 'مسیر نصب رسمی، اهمیت تایید دومرحله‌ای (`2FA`)، معنای واقعی `git config` و احراز هویت امن را توضیح می‌دهد.',
        codeExample: {
          title: 'دستورهای بررسی و تنظیم اولیه Git (خواندنی و ایمن)',
          lang: 'bash',
          code: `# ۱. بررسی نصب بودن Git (پس از نصب از git-scm.com/download/win)
git --version

# ۲. معرفی نویسنده Commitها (برای ثبت نام روی تاریخچه، نه ورود به حساب)
git config --global user.name "YOUR NAME"
git config --global user.email "YOUR EMAIL"`,
          lineNotes: [
            'برنامه Git را همیشه فقط از منبع رسمی `https://git-scm.com/download/win` دانلود کنید.',
            'در حساب GitHub حتماً تایید دومرحله‌ای (`2FA`) را فعال کنید.',
            '`user.name` و `user.email` فقط روی برچسب نویسنده Commit ثبت می‌شوند؛ می‌توانید از ایمیل خصوصی `noreply` حساب GitHub خودتان استفاده کنید.',
            'ورود واقعی برای ارسال کد توسط **Git Credential Manager** (پنجره امن مرورگر) انجام می‌شود؛ هرگز رمز عبور یا توکن شخصی را داخل کد یا فایل تنظیمات نگذارید.',
          ],
        },
        analogyAndTechnical: [
          {
            analogyTitle: 'تفاوت مهر امضا با کلید ورود به گاوصندوق',
            analogy: 'نام و ایمیل در `git config` مثل مهر نام شما پای گزارش شیفت است تا مشخص شود چه کسی آن تغییر را ثبت کرده است. اما کلید ورود واقعی به ساختمان (`GitHub Auth`) از طریق سیستم تایید امن (`Git Credential Manager` و `2FA`) انجام می‌شود.',
            technicalTitle: 'هشدار امنیتی رمز و توکن',
            technical: 'هیچ رمز حساب، Token یا کلید احراز هویت را نه در پیام‌های چت کپی کنید، نه در فرمان نمونه ذخیره کنید و نه داخل فایل‌های پروژه بنویسید.',
          },
        ],
        commonMistake: {
          misconception: 'تصور اینکه تنظیم `git config user.email` یعنی به حساب GitHub لاگین شده‌ام یا اگر کسی ایمیلم را بزند می‌تواند جای من Push کند.',
          reality: 'تنظیم نام و ایمیل فقط برچسب متادیتاست؛ بدون مجوز ورود واقعی (`Git Credential Manager` / `SSH`) هیچ‌کس نمی‌تواند به مخزن شما Push بزند.',
          why: 'جداسازی هویت نویسنده تاریخچه از مجوز ورود به سرور جلوی ابهام‌های اولیه را می‌گیرد.',
        },
        successCriterion: 'بدانید Git را از کجا نصب کنید، چطور وجودش را با `git --version` چک کنید و تفاوت `user.name` با لاگین اصلی را توضیح دهید.',
        nextConnection: {
          refs: [
            { label: 'نصب رسمی Git برای ویندوز', url: 'https://git-scm.com/download/win' },
            { label: 'مستندات تنظیم 2FA در GitHub', url: 'https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa' },
          ],
          bridgeToNext: 'پیش از ارسال هر فایل به GitHub، باید دو موضوع حیاتی را مشخص کنیم: عمومی بودن یا خصوصی بودن مخزن و لیست استثناهای `.gitignore`.',
        },
      },
      {
        id: 'public-private-gitignore',
        number: '۹.۳',
        title: 'Public در برابر Private و حفاظت از داده‌ها با `.gitignore`',
        question: 'اگر مخزن را Public بگذارم، آیا دیگران می‌توانند کد من را تغییر دهند؟ و چرا با وجود Private بودن هم باید حواسمان به `.env` باشد؟',
        situation: 'یک پروژه آموزشی مثل `AI-Information` قرار است عمومی (`Public`) باشد، اما پروژه‌های کاری شرکت خصوصی (`Private`) هستند.',
        problemSolved: 'مرز دسترسی مخزن عمومی و خصوصی و نقش فایل `.gitignore` در حذف داده‌های حساس و پوشه‌های سنگین را روشن می‌کند.',
        shortDefinitions: [
          { term: 'Public vs Private Repository', summary: 'مخزن `Public` برای همه قابل **مشاهده** است اما بدون مجوز شما کسی حق تغییر مستقیم شاخه اصلی را ندارد؛ مخزن `Private` فقط برای خودتان و همکاران مجاز قابل مشاهده است.' },
          { term: '.gitignore', summary: 'فایلی در ریشه پروژه که به Git می‌گوید کدام فایل‌ها و پوشه‌ها (مثل `.env` و `node_modules/`) هرگز نباید ثبت شوند.' },
        ],
        codeExample: {
          title: 'نمونه استاندارد `.gitignore` برای پروژه‌های مدرن وب',
          lang: 'gitignore',
          code: `node_modules/
dist/
.next/
.vercel/
.env
.env.*
!.env.example
*.pem
*.key
*.bak`,
          lineNotes: [
            'پوشه‌های `node_modules/` و خروجی‌های ساخت (`dist/`, `.next/`) قابل بازسازی‌اند و نیازی به ثبت ندارند.',
            'فایل‌های `.env` و `.env.*` که حاوی کلیدهای واقعی هستند کامل مستثنی می‌شوند؛ فقط الگوی خالی `.env.example` می‌تواند ثبت شود.',
            'آرشیوهای طراحی سنگین، فایل‌های اکسل واقعی کارخانه، پشتیبان دیتابیس و فایل‌های موقت خام نیز نباید وارد مخزن شوند.',
          ],
        },
        analogyAndTechnical: [
          {
            analogyTitle: 'مراقبت دوچندان در داده‌های مالی و نمونه',
            analogy: 'فایل `.gitignore` مثل سبد قرنطینه دم درِ خروج است: جلوی رفتن اسناد محرمانه روی میز کارمندان به بایگانی عمومی را می‌گیرد.',
            technicalTitle: 'نکته بسیار مهم درباره فایل‌های قبلاً ثبت‌شده',
            technical: 'اضافه کردن یک فایل به `.gitignore` تنها از **ثبت جدید** جلوگیری می‌کند؛ اگر کلید API یا فایل حساسی قبلاً در تاریخچه Commit شده باشد، حذف بعدی یا قرار دادن در `.gitignore` آن را از تاریخچه پاک نمی‌کند و باید فوراً کلید باطل و تعویض شود.',
          },
        ],
        commonMistake: {
          misconception: '«چون مخزن را Private ساختم، اشکالی ندارد رمز دیتابیس و فایل اکسل واقعی مشتریان را داخلش Commit کنم.»',
          reality: 'حتی در مخزن خصوصی هم اشتباه انسانی، افزودن همکار موقت یا عمومی شدن اشتباهی مخزن می‌تواند کل داده‌ها را افشا کند.',
          why: 'رازهای امنیتی (Secrets) و داده‌های واقعی مشتریان جایشان در مخزن کد نیست، حتی در حالت Private.',
        },
        successCriterion: 'بتوانید توضیح دهید فایل `.env.example` چه فرقی با `.env` دارد و چرا مخزن Public به معنی مجوز ویرایش برای عموم نیست.',
        nextConnection: {
          refs: [
            { label: 'مستندات .gitignore در GitHub', url: 'https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files' },
          ],
          bridgeToNext: 'اکنون گام‌به‌گام اولین مخزن خالی را می‌سازیم و با مرور مرحله‌ای تغییر، اولین Commit و Push را در دموی تعاملی تجربه می‌کنیم.',
        },
      },
      {
        id: 'first-repo-commit-push',
        number: '۹.۴',
        title: 'ساخت مخزن خالی، بررسی `git diff --cached` و اولین Push',
        question: 'چرا هنگام انتقال یک پروژه موجود از قبل، بهتر است مخزن جدید GitHub کاملاً خالی (بدون README) ساخته شود؟',
        situation: 'پروژه روی سیستم آماده است و در `https://github.com/new` مخزن تازه‌ای می‌سازید تا کد را به آن وصل کنید.',
        problemSolved: 'مسیر بی‌خطر و دقیق اتصال مخزن محلی موجود به GitHub را نشان می‌دهد و در دموی ۱۰ رفتار دکمه «ثبت» را در هر سه محیط شبیه‌سازی می‌کند.',
        demoId: 'demo-10',
        codeExample: {
          title: 'مسیر دقیق انتقال پروژه موجود به مخزن خالی GitHub',
          lang: 'bash',
          code: `# ۱. ابتدا وضعیت فعلی پوشه و ریموت‌های احتمالی را ببینید
git status
git remote -v

# ۲. فقط اگر سیستم گفت اینجا هنوز مخزن Git نیست:
git init

# ۳. انتخاب تغییرات بررسی‌شده (به‌جای git add . کورکورانه، وضعیت را چک کنید)
git add index.html src/
git diff --cached --stat
git diff --cached

# ۴. ثبت نسخه اول و اطمینان از نام شاخه main
git commit -m "Initial project setup"
git branch -M main

# ۵. فقط اگر قبلاً origin ثبت نشده بود، آدرس دقیق مخزن خالی را اضافه و ارسال کنید
git remote add origin https://github.com/OWNER/REPO.git
git push -u origin main`,
          lineNotes: [
            'در ساخت مخزن جدید در `github.com/new` برای پروژه موجود از قبل، گزینه افزودن خودکار README یا License را خالی بگذارید تا دو تاریخچه ناهمساز ساخته نشود.',
            'به جای تایپ چشم‌بسته `git add .` همیشه قبل از `commit` خروجی `git status` و `git diff --cached` را مرور کنید تا فایل اضافه یا محرمانه وارد نشود.',
            'اگر `git remote -v` از قبل `origin` را نشان داد، دوباره `git remote add origin` نزنید؛ ابتدا مقصدش را بررسی کنید.',
          ],
        },
        commonMistake: {
          misconception: 'ساخت مخزن همراه با `README` روی GitHub و سپس اجرا کردن `git push -f` برای پاک کردن مخزن.',
          reality: 'دستور Force Push تاریخچه را بازنویسی می‌کند و در راهنمای ایمن هیچ‌گاه پیشنهاد پیش‌فرض نیست.',
          why: 'با ساخت مخزن خالی هنگام انتقال پروژه موجود، اولین Push به‌صورت طبیعی و بدون تعارض ثبت می‌شود.',
        },
        successCriterion: 'در دموی ۱۰ روی مراحل Edit ← Stage ← Commit ← Push کلیک کنید و ببینید دقیقاً در کدام مرحله نسخه جدید وارد GitHub می‌شود.',
        nextConnection: {
          refs: [
            { label: 'انتقال پروژه محلی به GitHub (مستندات رسمی)', url: 'https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github' },
            { label: 'ارسال Commitها به مخزن دور', url: 'https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository' },
          ],
          bridgeToNext: 'در فصل ۱۰ می‌آموزیم در کار روزمره و تیمی چطور با شاخه‌های جدا (`Branch`) و `Pull Request` کار کنیم بدون آنکه نسخه اصلی را بشکنیم.',
        },
      },
    ],
    quiz: [
      {
        question: 'تفاوت اصلی `git commit` و `git push` چیست؟',
        options: [
          'commit تغییر را فقط در تاریخچه محلی روی کامپیوتر ثبت می‌کند؛ push آن تغییر ثبت‌شده را به مخزن آنلاین GitHub می‌فرستد',
          'commit آنلاین است و push آفلاین',
          'هر دو دقیقا یک کار را می‌کنند',
        ],
        answerIndex: 0,
        explanation: 'تا زمانی که Push نزنید، Commitهای شما فقط روی سیستم خودتان هستند و همکاران یا Vercel در GitHub آن‌ها را نمی‌بینند.',
      },
      {
        question: 'اگر یک مخزن GitHub را به‌صورت Public بسازیم، چه اتفاقی می‌افتد؟',
        options: [
          'همه کاربران اینترنت می‌توانند آزادانه فایل‌های شاخه اصلی را ویرایش کنند',
          'همه می‌توانند کد داخل مخزن را بخوانند، اما فقط افراد مجاز حق ارسال تغییر دارند',
          'فایل‌های .env خودکار رمزنگاری و امن می‌شوند',
        ],
        answerIndex: 1,
        explanation: 'Public بودن به معنی قابل‌دیدن برای عموم است (نه اجازه ویرایش برای عموم)، پس هیچ Secret یا فایل خصوصی نباید داخل آن ثبت شود.',
      },
      {
        question: 'قبل از زدن `git commit` برای اطمینان از اینکه فایل حساس یا اشتباهی آماده ثبت نشده، کدام دستور را می‌بینیم؟',
        options: [
          'git diff --cached و git status',
          'git push --force',
          'npm run delete',
        ],
        answerIndex: 0,
        explanation: 'خروجی git status و git diff --cached فهرست و جزییات تغییرات آماده‌شده برای ثبت را پیش از Commit نشان می‌دهند.',
      },
    ],
    glossaryTerms: ['git-vs-github', 'commit', 'gitignore'],
    citations: [
      { label: 'Git Official Windows Download', url: 'https://git-scm.com/download/win' },
      { label: 'GitHub Docs: Get Started', url: 'https://docs.github.com/en/get-started' },
      { label: 'GitHub Docs: Adding locally hosted code', url: 'https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github' },
    ],
  },
  {
    number: 10,
    numberFa: '۱۰',
    slug: '10-git-daily-team',
    partId: 'part-3',
    title: 'GitHub در کار روزمره و تیمی',
    subtitle: 'کار با Branch جدا، Pull Request، بازبینی تغییر، حفاظت از main و حل خطاهای رایج بدون تخریب تاریخچه',
    level: 'کاربردی',
    prerequisite: 'فصل ۹ — Git و GitHub از صفر',
    readingMinutes: 14,
    factoryThread: 'می‌خواهیم فاصله کارت‌های داشبورد کارخانه را اصلاح کنیم بدون اینکه اگر تغییر ما نقصی داشت، نسخه پایدار `main` که تیم استفاده می‌کند خراب شود.',
    executiveSummary: {
      keyIdea: 'برای هر کار تازه یک **شاخه مستقل (`Branch`)** از `main` به‌روز بسازید، تغییرات را در **Pull Request** بررسی کنید و تنها پس از تست و تأیید در `main` ادغام کنید (`Merge`).',
      takeaways: [
        'هر بار مخزن جدید نسازید؛ روی همان پروژه با `git pull --ff-only` تغییرات مطمئن را بگیرید و در شاخه کاری کار کنید.',
        'هر Commit مستقل با پیام روشن ثبت شود (مثلاً «اصلاح فاصله کارت‌های داشبورد» به‌جای پیام مبهم «update»).',
        'در خطاهای هم‌زمانی (`non-fast-forward` یا Conflict) توقف و بررسی کنید؛ `Force push` راه‌حل روزمره نیست و برای برگشت تغییر منتشرشده از `git revert` استفاده می‌شود.',
      ],
      managerAction: 'اگر امکان تنظیم Branch Protection روی مخزن دارید، ادغام مستقیم روی `main` را محدود کنید تا تغییرات حتماً از مسیر Pull Request و تأیید عبور کنند.',
      skipTodayNote: 'لازم نیست دستورات پیچیده Rebase یا ادغام دستی چندتایی را الان حفظ کنید؛ شناخت مسیر ایمن `Branch ← PR ← Review ← Merge` کافی است.',
    },
    lessons: [
      {
        id: 'daily-pull-and-clean-commits',
        number: '۱۰.۱',
        title: 'چرخه روزانه بدون مخزن جدید: `git pull --ff-only` و Commit معنادار',
        question: 'وقتی دیروز پروژه‌ام را روی GitHub گذاشتم، امروز برای تغییر جدید باید دوباره مخزن بسازم؟',
        situation: 'دو روز از شروع پروژه گذشته است و می‌خواهید تغییر جدیدی روی همان داشبورد نمونه کارخانه اعمال کنید.',
        problemSolved: 'آرامش کار پیوسته روی یک مخزن واحد و نحوه دریافت ایمن تغییرات آنلاین قبل از شروع کار را آموزش می‌دهد.',
        codeExample: {
          title: 'شروع کار روزمره روی یک مخزن موجود',
          lang: 'bash',
          code: `# ۱. بررسی وضعیت شاخه فعلی و نبود تغییر نیمه‌تمام ثبت‌نشده
git status

# ۲. دریافت ایمن آخرین نسخه بدون ایجاد ادغام‌های ناخواسته
git pull --ff-only`,
          lineNotes: [
            'هرگز برای هر تغییر کوچک مخزن تازه در GitHub نسازید؛ تمام تاریخچه در یک مخزن می‌ماند.',
            'پرچم `--ff-only` تضمین می‌کند فقط در صورتی به‌روزرسانی شود که تغییر تداخلی محلی وجود نداشته باشد؛ در صورت تعارض، متوقف می‌شود تا با دقت بررسی کنید.',
            'به جای انباشتن ۱۰ تغییر نامربوط در یک Commit با پیام «fix»، هر تغییر مستقل را جداگانه با پیام روشن ثبت کنید.',
          ],
        },
        commonMistake: {
          misconception: 'ساخت مخزن‌های جدید با نام‌های `Project-v1`, `Project-v2`, `Project-final` در GitHub.',
          reality: 'تعدد مخزن تاریخچه تغییرات، لینک‌های Preview و همکاری تیمی را تکه‌تکه و غیرقابل پیگیری می‌کند.',
          why: 'قدرت اصلی GitHub در نگه‌داشتن تمام چرخه عمر یک محصول درون یک مخزن منظم با شاخه‌هاست.',
        },
        successCriterion: 'بدانید چرا قبل از شروع هر تغییر جدید در پروژه تیمی، اجرای `git status` و `git pull --ff-only` از تعارض‌های بعدی پیشگیری می‌کند.',
        nextConnection: {
          refs: [
            { label: 'مدیریت شاخه‌ها در GitHub Docs', url: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches' },
          ],
          bridgeToNext: 'اکنون می‌بینیم چطور روی یک شاخه جداگانه تغییر را اجرا و پیش از ورود به نسخه اصلی بازبینی می‌کنیم.',
        },
      },
      {
        id: 'branch-pr-review-merge',
        number: '۱۰.۲',
        title: 'Branch مستقل، Pull Request، بازبینی تغییرات و Merge',
        question: 'چطور ظاهر داشبورد را تغییر بدهیم به طوری که اگر نتیجه خوب نبود، نسخه اصلی `main` اصلاً دست نخورده باشد؟',
        situation: 'تسک اصلاح فاصله کارت‌ها تعریف شده است؛ باید از `main` به‌روز شاخه `fix/dashboard-ui` بسازید، تست کنید، PR بزنید و بازبینی را ببینید.',
        problemSolved: 'قلب کار حرفه‌ای با GitHub را با نمودار کلیک‌پذیر، مشاهده دو خط تغییر (`Diff`) و دکمه تأیید/رد در دموی ۱۱ لمس‌پذیر می‌کند.',
        demoId: 'demo-11',
        codeExample: {
          title: 'مسیر کار ایمن روی شاخه کاری جداگانه',
          lang: 'bash',
          code: `# ۱. رفتن به main و به‌روز کردن آن
git switch main
git pull --ff-only

# ۲. ساخت و ورود به شاخه جدید برای این تسک مشخص
git switch -c fix/dashboard-ui

# ۳. پس از تغییر و تست محلی: بررسی تغییر، Stage مشخص، Commit و Push شاخه
git status
git diff
git add src/styles/cards.css
git commit -m "Improve dashboard card spacing"
git push -u origin fix/dashboard-ui`,
          lineNotes: [
            '`git switch -c fix/dashboard-ui` یک خط موازی تازه از روی `main` می‌سازد.',
            'در GitHub از روی این شاخه یک **Pull Request (PR)** می‌سازید تا ناظر در تب `Files changed` دقیقاً خط‌های سبز (اضافه‌شده) و قرمز (حذف‌شده) و وضعیت چک‌های خودکار (`CI`) را ببیند.',
            'اگر ناظر ایراد دید، تغییر روی همین شاخه اصلاح می‌شود؛ تنها پس از تأیید، PR در `main` ادغام (`Merge`) می‌شود.',
          ],
        },
        commonMistake: {
          misconception: 'انجام دادن کارهای آزمایشی مستقیماً روی شاخه `main` و انتشار خودکار خطا برای همه کاربران.',
          reality: 'شاخه `main` باید همیشه نسخه پایدار بماند؛ آزمایش و اصلاح جایشان در شاخه کاری و لینک Preview است.',
          why: 'وقتی تغییر درون PR قرار می‌گیرد، حتی چند روز بعد هم معلوم است دقیقاً چرا و با تأیید چه کسی وارد نسخه اصلی شده است.',
        },
        successCriterion: 'در دموی ۱۱ روی شاخه کاری، پنل Diff دو خطی و هر دو حالت «نیاز به اصلاح» و «تأیید و Merge» کلیک کنید و تفاوت نتیجه را ببینید.',
        nextConnection: {
          refs: [
            { label: 'درباره Pull Requestها در GitHub', url: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests' },
          ],
          bridgeToNext: 'وقتی تیم بزرگ‌تر می‌شود، چطور روی مخزن قوانین حفاظتی و حداقل دسترسی برای اعضا بگذاریم؟',
        },
      },
      {
        id: 'branch-protection-and-roles',
        number: '۱۰.۳',
        title: 'حفاظت از شاخه `main`، نقش‌های همکاری و حداقل دسترسی',
        question: 'چطور مطمئن شوم هیچ‌کس (حتی ایجنت به اشتباه) بدون بررسی و PR مستقیماً شاخه `main` را عوض نکند؟',
        situation: 'یک همکار تازه یا یک ناظر بیرونی به مخزن اضافه می‌شود و نمی‌خواهید دسترسی حذف مخزن یا تغییر بدون بازبینی در `main` داشته باشد.',
        problemSolved: 'اصول امنیت همکاری روی مخازن (`Branch Protection`, `Least Privilege`, `Roles`) و تفکیک GitHub از دیتابیس و میزبانی را توضیح می‌دهد.',
        shortDefinitions: [
          { term: 'Branch Protection', summary: 'تنظیم در GitHub که Push مستقیم به `main` را می‌بندد و ادغام را منوط به باز شدن Pull Request و پاس شدن چک‌ها می‌کند.' },
          { term: 'Least Privilege (حداقل دسترسی)', summary: 'به هر عضو تیم فقط همان سطح دسترسی (خواندن، بررسی، یا نوشتن محدود) داده می‌شود که برای کارش لازم است.' },
        ],
        analogyAndTechnical: [
          {
            analogyTitle: 'تشبیه کارخانه: امضای دو مرحله‌ای سرپرست و مدیر',
            analogy: 'در انبار، انباردار نمی‌تواند برگه موجودی تاییدشده ماه گذشته را بدون فرم اصلاح و تایید سرپرست خط بزند. `Branch Protection` همین قفل حفاظتی روی نسخه رسمی کد است.',
            technicalTitle: 'تاکید دوباره: GitHub فقط کد و تاریخچه است',
            technical: 'GitHub نه پایگاه داده مشتریان شماست و نه لزوماً سایت زنده قابل بازدید. این پلتفرم صرفاً خانه سورس‌کد، تاریخچه تغییرات، بازبینی PR و هماهنگی قبل از انتشار است.',
          },
        ],
        commonMistake: {
          misconception: 'دادن دسترسی کامل Admin مخزن به هر همکار یا سرویس آزمایشی فقط برای اینکه سریع‌تر کار کند.',
          reality: 'دسترسی بیش از حد ریسک حذف تصادفی یا تغییر تنظیمات حفاظتی را بالا می‌برد؛ جزئیات دقیق امکانات حفاظت شاخه نیز به نوع پلن و عمومی/خصوصی بودن مخزن بستگی دارد.',
          why: 'مدیریت نقش‌ها بخشی از بلوغ مالکیت محصول است.',
        },
        successCriterion: 'بدانید هنگام دعوت همکار یا ناظر به مخزن، چه سطح دسترسی لازم است و چرا قفل کردن `main` ارزشمند است.',
        nextConnection: {
          refs: [
            { label: 'درباره شاخه‌های محافظت‌شده (Protected Branches)', url: 'https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches' },
          ],
          bridgeToNext: 'اکنون ببینیم اگر در کار با Git به خطاهای رایج مثل `Push rejected` یا ثبت تغییر اشتباه برخوردیم، راه حل ایمن چیست.',
        },
      },
      {
        id: 'git-errors-and-safe-revert',
        number: '۱۰.۴',
        title: 'خطایابی رایج و تفاوت `git revert` با پاک کردن تاریخچه',
        question: 'اگر یک تغییر اشتباه را Commit و Push کردم یا پیام `non-fast-forward` گرفتم، چه کار کنم؟',
        situation: 'در ترمینال پیام `push rejected / non-fast-forward` می‌بینید یا متوجه می‌شوید آخرین Commit دکمه ثبت را خراب کرده است.',
        problemSolved: 'مقابله امن با چهار خطای مشهور Git و آموزش `git revert` به‌عنوان جایگزین ایمن برای `force push` و دستکاری تاریخچه.',
        comparisonTable: {
          caption: 'خطاهای رایج کار تیمی در Git و اقدام امن',
          headers: ['خطا / وضعیت', 'معنی دقیق', 'اقدام ایمن و درست'],
          rows: [
            ['`remote origin already exists`', 'نشانی `origin` قبلاً ثبت شده است', 'اجرای `git remote -v`؛ اگر مقصد درست است مرحله add را رد کنید'],
            ['`push rejected / non-fast-forward`', 'روی GitHub تغییراتی وجود دارد که روی سیستم شما نیست', 'از `Force push` استفاده نکنید؛ وضعیت را با `git status` و `git pull --ff-only` یا بررسی اختلاف هماهنگ کنید'],
            ['`Merge Conflict`', 'دو شاخه هم‌زمان یک خط مشترک از یک فایل را تغییر داده‌اند', 'توقف کنید، نشانگرهای اختلاف را در ویرایشگر با دقت بررسی و با همکار هماهنگ کنید'],
            ['ثبت تغییر اشتباه در تاریخچه', 'تغییر خراب وارد شاخه یا main شده است', 'استفاده از `git revert COMMIT_ID` برای ثبت یک Commit معکوس و ایمن بدون حذف تاریخچه'],
          ],
        },
        analogyAndTechnical: [
          {
            analogyTitle: 'تفاوت لاک‌غلط‌گیر روی دفتر حسابداری در برابر سند اصلاحی رسمی',
            analogy: 'در حسابداری کارخانه، هیچ‌کس با لاک‌غلط‌گیر یا پاره کردن برگه (`Force Push / حذف تاریخچه`) اشتباه دیروز را پاک نمی‌کند؛ یک **سند اصلاحی معکوس** (`git revert`) با تاریخ امروز ثبت می‌شود تا هم اشتباه خنثی شود و هم ردپای شفاف بماند.',
            technicalTitle: 'چرا Force Push پیشنهاد پیش‌فرض نیست؟',
            technical: 'بازنویسی تاریخچه مشترک می‌تواند کار همکاران را دچار سردرگمی و حذف تغییرات کند. در این کتابچه نیازی به اجرای هیچ دستور مخربی ندارید؛ در خطاها آرام توقف و تفاوت‌ها را بررسی کنید.',
          },
        ],
        commonMistake: {
          misconception: 'استفاده از `git push --force` به محض دیدن خطای رد شدن Push.',
          reality: 'Force Push می‌تواند تغییرهای ثبت‌شده روی مخزن آنلاین را بازنویسی یا از دید دیگران گم کند.',
          why: 'همیشه ابتدا ببینید چرا مخزن آنلاین جلوتر است؛ سپس تغییرات را با هم هماهنگ کنید.',
        },
        successCriterion: 'بتوانید در جمله کوتاه تفاوت `git revert` (ثبت تغییر معکوس) را با پاک کردن تاریخچه توضیح دهید.',
        nextConnection: {
          refs: [
            { label: 'بازگرداندن تغییرات با git revert در GitHub Docs', url: 'https://docs.github.com/en/desktop/managing-commits/reverting-a-commit-in-github-desktop' },
          ],
          bridgeToNext: 'اکنون که کد با تاریخچه امن در GitHub قرار دارد، در فصل ۱۱ آن را به وب‌سایت واقعی آنلاین تبدیل می‌کنیم: Hosting، Preview و Production.',
        },
      },
    ],
    quiz: [
      {
        question: 'هدف از ساخت یک `Branch` جداگانه برای تسک جدید چیست؟',
        options: [
          'ساخت یک مخزن کاملاً جدید و بی‌ربط',
          'انجام تغییر، تست و ساخت Preview بدون دستکاری مستقیم نسخه پایدار `main`',
          'پنهان کردن کد از دید GitHub',
        ],
        answerIndex: 1,
        explanation: 'شاخه جدا به شما اجازه می‌دهد با خیال راحت تغییر و تست انجام دهید و فقط پس از تأیید PR آن را در main ادغام کنید.',
      },
      {
        question: 'اگر یک Commit اشتباه قبلاً به مخزن مشترک Push شده باشد، امن‌ترین روش خنثی کردن آن چیست؟',
        options: [
          'پاک کردن تاریخچه با Force Push',
          'استفاده از `git revert` برای ثبت یک Commit معکوس که تغییر را خنثی می‌کند',
          'ایجاد یک حساب جدید در GitHub',
        ],
        answerIndex: 1,
        explanation: 'دستور git revert یک Commit جدید و معکوس ثبت می‌کند تا تاریخچه مشترک دست‌نخورده و قابل پیگیری بماند.',
      },
    ],
    glossaryTerms: ['branch', 'pull-request', 'revert'],
    citations: [
      { label: 'GitHub Docs: About Pull Requests', url: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests' },
      { label: 'GitHub Docs: Protected Branches', url: 'https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches' },
    ],
  },
  {
    number: 11,
    numberFa: '۱۱',
    slug: '11-hosting-deploy',
    partId: 'part-3',
    title: 'انتشار وب‌سایت: Hosting، Preview و Production',
    subtitle: 'از دامنه و DNS تا Build و Deploy، مقایسه GitHub Pages، Vercel و Cloudflare Pages و مرزهای امنیتی انتشار',
    level: 'کاربردی',
    prerequisite: 'فصل ۱، ۸ و ۱۰',
    readingMinutes: 14,
    factoryThread: 'می‌خواهیم پیش‌نمایش شاخه `fix/dashboard-ui` را در لینک آزمایشی ببینیم، لاگ شکست Build را بخوانیم و بفهمیم چرا خصوصی بودن GitHub سایت را خصوصی نمی‌کند.',
    executiveSummary: {
      keyIdea: 'انتشار واقعی وب‌سایت فراتر از آپلود فایل است: سرویس میزبانی کد را از GitHub می‌گیرد، فرمان `Build` را اجرا می‌کند و بسته به شاخه، لینک **Preview** (آزمایشی) یا **Production** (نسخه اصلی) می‌سازد.',
      takeaways: [
        'برای کتابچه‌های استاتیک و سایت‌های معرفی، `GitHub Pages`، `Cloudflare Pages` و `Vercel` گزینه‌های سبک و مناسبی‌اند؛ برای پروژه‌های دارای Next.js و منطق سرور (مانند مطالعه موردی Dudly)، میزبان دارای قابلیت اجرای سرور لازم است.',
        'خصوصی (`Private`) بودن مخزن کد در GitHub به هیچ عنوان وب‌سایت منتشرشده در Vercel را خصوصی نمی‌کند؛ کنترل ورود و مجوز برنامه باید جداگانه انجام شوند.',
        'متغیرهای محیطی محرمانه (`Environment Variables`) هرگز نباید وارد Git شوند و بر اساس محیط (Local / Preview / Production) جداگانه تنظیم می‌شوند.',
      ],
      managerAction: 'پیش از اینکه سیستم دارای داده واقعی شرکت منتشر شود، دسترسی صفحه، لاگین کاربر و حفاظت محیط را بررسی کنید؛ هیچ تغییر DNS یا خرید دامنه را بدون بررسی صاحب دامنه انجام ندهید.',
      skipTodayNote: 'نیازی به یادگیری تنظیمات پیچیده رکوردهای DNS یا اسکریپت‌های CI پیشرفته ندارید؛ مسیر کلی `Push ← Build ← Preview ← Merge ← Production` کافی است.',
    },
    lessons: [
      {
        id: 'domain-dns-https-build-deploy',
        number: '۱۱.۱',
        title: 'دامنه، DNS، HTTPS و فرق Upload فایل با Build و Deploy',
        question: 'چرا کپی کردن فایل‌های کد روی یک پوشه اینترنتی مثل قدیمی‌ها همیشه یک اپلیکیشن مدرن را بالا نمی‌آورد؟',
        situation: 'پروژه با TypeScript و کامپوننت‌ها ساخته شده است و همکار می‌پرسد چرا فقط فایل `src/` را آپلود نمی‌کنیم.',
        problemSolved: 'مسیر حرکت مرورگر از دامنه و DNS تا سرور را ترسیم و تفاوت اجرای Build در سرور میزبانی با آپلود ساده را روشن می‌کند.',
        shortDefinitions: [
          { term: 'DNS (Domain Name System)', summary: 'دفترچه راهنمای اینترنت که نام دامنه انسانی (`example.com`) را به نشانی سرور میزبان وصل می‌کند.' },
          { term: 'Build vs Deploy', summary: '`Build` کد منبع را به خروجی بهینه تبدیل می‌کند؛ `Deploy` آن خروجی را روی سرور میزبان زنده و در دسترس قرار می‌دهد.' },
        ],
        diagramId: 'svg-dns-deploy-path',
        analogyAndTechnical: [
          {
            analogyTitle: 'تشبیه کارخانه: ارسال مواد اولیه در برابر کارخانه بسته‌بندی و شبکه توزیع',
            analogy: 'آپلود کردن فایل‌های خام `src/` روی اینترنت مثل فرستادن گندم خام و دستگاه بازشده مستقیم به فروشگاه است؛ مشتری نمی‌تواند آن را مصرف کند! مرحله `Build` مواد خام را آسیاب و بسته‌بندی می‌کند (`dist/`) و مرحله `Deploy` بسته آماده را روی قفسه فروشگاه اینترنتی (`Hosting`) قرار می‌دهد.',
            technicalTitle: 'تغییر دامنه و DNS فقط با تصمیم و تأیید',
            technical: 'اتصال دامنه اختصاصی نیازمند تنظیم رکوردهای DNS نزد ثبت‌کننده دامنه و صدور خودکار گواهی `HTTPS` توسط میزبان است. هرگونه تغییر واقعی DNS یا اتصال دامنه باید تنها پس از بررسی و تأیید صاحب دامنه انجام شود.',
          },
        ],
        commonMistake: {
          misconception: 'ارسال لینک دامنه اصلی پیش از بررسی رکوردهای DNS یا فعال شدن HTTPS.',
          reality: 'تغییرات DNS و صدور گواهی ممکن است زمان ببرند و اشتباه در رکوردها می‌تواند ایمیل یا سایت قبلی دامنه را مختل کند.',
          why: 'همیشه پیش از تغییر DNS از رکوردهای قبلی (به‌خصوص رکوردهای ایمیل) اطلاع و نسخه پشتیبان داشته باشید.',
        },
        successCriterion: 'بتوانید تفاوت مراحل ساخت محلی (`npm run dev`)، Build نهایی و Deploy را در یک مسیر متوالی نام ببرید.',
        nextConnection: {
          refs: [
            { label: 'مستندات DNS در Cloudflare', url: 'https://developers.cloudflare.com/dns/' },
          ],
          bridgeToNext: 'اکنون سه سرویس محبوب میزبانی را مقایسه می‌کنیم تا ببینیم کدام یک به درد پروژه شما می‌خورد.',
        },
      },
      {
        id: 'github-pages-vercel-cloudflare',
        number: '۱۱.۲',
        title: 'مقایسه GitHub Pages، Vercel و Cloudflare Pages',
        question: 'بین GitHub Pages، Vercel و Cloudflare Pages کدام یک برای کتابچه استاتیک مناسب است و کدام برای پروژه Next.js؟',
        situation: 'دو خروجی متفاوت داریم: همین کتابچه آموزشی ایستا و یک اپلیکیشن فرضی کارخانه با Next.js و Back-end.',
        problemSolved: 'هر میزبان را بر اساس نوع پروژه و محدودیت‌های واقعی انتخاب می‌کند و مرز استاتیک با داینامیک را جدا نگه می‌دارد.',
        comparisonTable: {
          caption: 'انتخاب میزبان متناسب با نوع پروژه (شرایط و سقف پلن‌ها را در مستندات رسمی هر سرویس ببینید)',
          headers: ['سرویس', 'بهترین کاربرد', 'نکته فنی و محدودیت', 'مستندات رسمی'],
          rows: [
            ['GitHub Pages', 'مستندات، کتابچه‌ها و سایت‌های کاملاً استاتیک (مانند این کتابچه)', 'فقط فایل‌های استاتیک؛ Back-end زنده اجرا نمی‌کند و در مخزن پروژه به `base` مسیر (مثل `/AI-Information/`) دقت می‌شود', 'docs.github.com/pages'],
            ['Cloudflare Pages', 'سایت‌های استاتیک سریع، لندینگ‌پیج‌ها و اتصال به Workers', 'شبکه توزیع گسترده، پشتیبانی خوب از پیش‌نمایش شاخه؛ برای برخی پروژه‌های سرور محور نیاز به آداپتور دارد', 'developers.cloudflare.com/pages'],
            ['Vercel', 'پروژه‌های Next.js، اپلیکیشن‌های مدرن و سایت‌های دارای Preview خودکار هر شاخه', 'تشخیص خودکار Preset، پشتیبانی یکپارچه از Preview و سرورهای سبک؛ استفاده تجاری و سقف منابع تابع قوانین پلن سرویس است', 'vercel.com/docs'],
          ],
        },
        analogyAndTechnical: [
          {
            analogyTitle: 'تفکیک این کتابچه استاتیک از پروژه مطالعه موردی Next.js',
            analogy: 'کتابچه **AI Information** کاملاً استاتیک ساخته می‌شود تا روی هر سه میزبان (`GitHub Pages`, `Cloudflare Pages`, `Vercel`) بدون نیاز به سرور یا دیتابیس کار کند. اما در مطالعه موردی فصل ۱۶ (بر پایه الگوی پروژه Next.js + Back-end)، چون منطق سرور و API وجود دارد، نیاز به بستر اجرای سرور مثل `Vercel` و اتصال امن به پایگاه داده در معماری هدف است.',
            technicalTitle: 'اهمیت Base Path در GitHub Pages',
            technical: 'وقتی سایت روی زیرمسیری مانند `/AI-Information/` منتشر می‌شود، همه لینک‌های داخلی و فونت‌ها باید آگاه به همان مسیر پایه باشند و مسیر هر صفحه به‌صورت پوشه‌ای ساخته شود تا با زدن Refresh در مرورگر خطای ۴۰۴ رخ ندهد.',
          },
        ],
        commonMistake: {
          misconception: 'تلاش برای اجرای سرور دیتابیس و کلیدهای محرمانه داخل سایت کاملاً استاتیک GitHub Pages.',
          reality: 'فایل‌های منتشرشده روی GitHub Pages مستقیماً برای مرورگر کاربر ارسال می‌شوند و هیچ محیط سرور مخفی برای نگهداری Secret ندارند.',
          why: 'همیشه نوع پروژه را پیش از انتخاب میزبان مشخص کنید.',
        },
        successCriterion: 'بتوانید دلیل استاتیک بودن کتابچه حاضر و دلیل نیاز یک پروژه Next.js با Back-end به میزبان سروری را توضیح دهید.',
        nextConnection: {
          refs: [
            { label: 'مستندات GitHub Pages', url: 'https://docs.github.com/en/pages' },
            { label: 'مستندات Cloudflare Pages', url: 'https://developers.cloudflare.com/pages/' },
            { label: 'مستندات Git و Deploy در Vercel', url: 'https://vercel.com/docs/git' },
          ],
          bridgeToNext: 'اکنون مسیر اتصال مخزن، ساخت لینک Preview، تنظیم Environment Variables و خواندن لاگ Build را در دموی ۱۲ می‌بینیم.',
        },
      },
      {
        id: 'preview-production-env-logs',
        number: '۱۱.۳',
        title: 'اتصال به میزبان، Preview در برابر Production، متغیرهای محیطی و Build Logs',
        question: 'چرا با وجود Push کردن کد به GitHub، وب‌سایت اصلی تغییر نکرده است یا لینک Preview ساخته نمی‌شود؟',
        situation: 'یک شاخه کاری را به GitHub Push کرده‌اید اما روی سایت اصلی چیزی تغییر نکرده؛ یا برعکس، Build در سرور خطا داده و متوقف شده است.',
        problemSolved: 'دقیقاً نشان می‌دهد اتصال GitHub به میزبان (مثلاً Vercel) چطور شاخه کاری را به **Preview** و شاخه `main` را به **Production** تبدیل می‌کند و شکست Build چطور خوانده می‌شود.',
        demoId: 'demo-12',
        analogyAndTechnical: [
          {
            analogyTitle: 'چهار تنظیم کلیدی در Import کردن پروژه',
            analogy: 'هنگام اتصال مخزن به میزبان با حداقل مجوز دسترسی لازم: ۱) **Framework Preset** (مثلاً Astro یا Next.js)، ۲) **Root Directory** (اگر کد پروژه داخل پوشه اصلی یا زیرپوشه است)، ۳) **Build Command** (`npm run build`) و ۴) **Output Directory** (`dist` یا خروجی پیش‌فرض).',
            technicalTitle: 'Preview vs Production و Environment Variables',
            technical: 'به‌طور معمول در اتصال‌های مبتنی بر Git (در صورت فعال بودن تنظیم پیش‌فرض)، Push روی شاخه کاری یک لینک **Preview** جداگانه می‌سازد و Merge روی `main` نسخه **Production** را به‌روز می‌کند؛ اما این رفتار بسته به پیکربندی پروژه می‌تواند متفاوت باشد. کلیدها و تنظیمات هر محیط نیز در بخش **Environment Variables** به‌صورت جداگانه (Development / Preview / Production) تعریف می‌شوند تا داده آزمایشی با محیط اصلی قاطی نشود.',
          },
        ],
        commonMistake: {
          misconception: 'قرار دادن کلید سرور یا متغیر واقعی در کد و امید داشتن به اینکه میزبان آن را پنهان کند.',
          reality: 'متغیرهای محرمانه فقط در پنل امن تنظیمات میزبان وارد می‌شوند؛ در کد فقط نام متغیر (`process.env.SECRET_KEY`) صدا زده می‌شود.',
          why: 'جداسازی کد از پیکربندی محیطی، کلیدها را از تاریخچه Git دور نگه می‌دارد.',
        },
        successCriterion: 'در دموی ۱۲ هر سه حالت «Push شاخه (Preview)»، «Merge در main (Production)» و «شکست Build (خواندن لاگ)» را آزمایش کنید.',
        nextConnection: {
          refs: [
            { label: 'مستندات Environment Variables در Vercel', url: 'https://vercel.com/docs/environment-variables' },
          ],
          bridgeToNext: 'پیش از انتشار یک سیستم سازمانی واقعی، مهم‌ترین مرز امنیتی آنلاین را مرور می‌کنیم.',
        },
      },
      {
        id: 'deployment-security-boundaries',
        number: '۱۱.۴',
        title: 'مرز امنیتی انتشار: مخزن Private به‌معنی سایت خصوصی نیست',
        question: 'اگر کد مخزن در GitHub خصوصی (`Private`) باشد، آیا لینک ساخته شده در Vercel هم مخفی و امن است؟',
        situation: 'مدیر گمان می‌کند چون مخزن کارخانه در GitHub خصوصی است، پس لینک سایت منتشرشده فقط برای کارمندان کارخانه باز می‌شود.',
        problemSolved: 'یکی از خطرناک‌ترین سوءبرداشت‌های امنیت وب را قبل از ورود به مباحث API و پایگاه داده اصلاح می‌کند.',
        shortDefinitions: [
          { term: 'Private Repo != Private Website', summary: 'خصوصی بودن مخزن فقط جلوی دیدن سورس‌کد را می‌گیرد؛ اما وب‌سایت ساخته‌شده در آدرس عمومی برای هر کسی که لینک را پیدا کند یا حدس بزند باز است مگر حفاظت ورود داشته باشد.' },
        ],
        analogyAndTechnical: [
          {
            analogyTitle: 'تشبیه کارخانه: قفل بودن دفتر طراحی در برابر باز بودن درِ نمایشگاه',
            analogy: 'اینکه نقشه‌های مهندسی در گاوصندوق کارخانه قفل است (`Private Repo`)، مانع ورود رهگذر به ویترین نمایشگاهی که درِ آن را باز گذاشته‌اید (`Public Deploy URL`) نمی‌شود!',
            technicalTitle: 'چهار شرط لازم قبل از نمایش داده واقعی کارخانه',
            technical: 'پیش از اینکه هر سیستم سازمانی یا مالی داده واقعی نشان دهد، چهار لایه مستقل باید بررسی شوند: ۱) **حفاظت Deployment / محیط تست** (مثل Deployment Protection در محیط آزمایشی)، ۲) **احراز هویت کاربران (`Auth`)**، ۳) **کنترل دسترسی داده‌ها (`Authorization / RLS`)** و ۴) **آزمایش اولیه صرفاً با داده ساختگی**.',
          },
        ],
        commonMistake: {
          misconception: 'فکر اینکه «لینک Preview یا Production طولانی و سخت است، پس کسی پیدایش نمی‌کند».',
          reality: 'امنیت از راه پنهان نگه داشتن آدرس (Security by Obscurity) امنیت واقعی نیست؛ لینک‌ها در لاگ مرورگر، ایمیل یا تاریخچه شبکه ثبت می‌شوند.',
          why: 'تا سیستم ورود کاربر و مجوز سرور فعال نشده، هرگز داده واقعی مشتریان یا مالی را در سایت متصل قرار ندهید.',
        },
        successCriterion: 'همیشه تفاوت بین «حفاظت از سورس‌کد در GitHub» و «حفاظت از وب‌سایت و داده‌های منتشرشده» را دقیق تفکیک کنید.',
        nextConnection: {
          refs: [
            { label: 'مستندات محافظت از Deployment در Vercel', url: 'https://vercel.com/docs/deployment-protection' },
          ],
          bridgeToNext: 'پایان بخش ۳! از فصل ۱۲ وارد بخش ۴ (داده، API و ایجنت) می‌شویم تا بفهمیم ارتباط امن بین رابط کاربری، سرور، AI و پایگاه داده چگونه طراحی می‌شود.',
        },
      },
    ],
    quiz: [
      {
        question: 'اگر مخزن کد در GitHub روی حالت `Private` باشد، وضعیت وب‌سایت منتشرشده روی Vercel چگونه است؟',
        options: [
          'سایت خودکار برای همه قفل می‌شود و نیاز به رمز دارد',
          'فقط سورس‌کد مخفی می‌ماند؛ خود وب‌سایت یا لینک آن برای محافظت نیازمند تنظیمات Auth، دسترسی یا Deployment Protection مستقل است',
          'سایت اصلاً نمی‌تواند منتشر شود',
        ],
        answerIndex: 1,
        explanation: 'خصوصی بودن مخزن GitHub هیچ محافظتی روی دسترسی بازدیدکنندگان به وب‌سایت آنلاین ایجاد نمی‌کند.',
      },
      {
        question: 'وقتی شاخه کاری (`fix/dashboard-ui`) را Push می‌کنیم ولی هنوز در `main` ادغام نشده، معمولاً در میزبان‌هایی مثل Vercel چه ساخته می‌شود؟',
        options: [
          'یک لینک Preview آزمایشی جدا از نسخه اصلی سایت',
          'حذف کامل وب‌سایت اصلی',
          'تغییر مستقیم نام دامنه شرکت',
        ],
        answerIndex: 0,
        explanation: 'ساخت لینک Preview برای شاخه‌های کاری به ناظر و مالک اجازه می‌دهد تغییر را آنلاین آزمایش کنند و بعد در main ادغام نمایند.',
      },
    ],
    glossaryTerms: ['deploy', 'preview-vs-production', 'env-vars', 'dns'],
    citations: [
      { label: 'Vercel Git Deployments Docs', url: 'https://vercel.com/docs/git' },
      { label: 'Cloudflare Pages Docs', url: 'https://developers.cloudflare.com/pages/' },
      { label: 'GitHub Pages Docs', url: 'https://docs.github.com/en/pages' },
    ],
  },
];
