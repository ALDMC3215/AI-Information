import type { BookPart } from './types';

export const BOOK_PARTS: BookPart[] = [
  {
    id: 'part-1',
    order: 1,
    title: 'بخش ۱ · مبانی وب و ذهنیت محصول',
    subtitle: 'فصل ۰ تا ۳: از هدف‌گذاری تا فایل، مرورگر، ساختار صفحه و HTML/CSS/JS',
  },
  {
    id: 'part-2',
    order: 2,
    title: 'بخش ۲ · ابزارها، پرامپت و طراحی UI/UX',
    subtitle: 'فصل ۴ تا ۷: انتخاب فناوری، ابزارهای AI، بریف اجرایی و سیستم طراحی',
  },
  {
    id: 'part-3',
    order: 3,
    title: 'بخش ۳ · اجرای محلی، Git و انتشار وب',
    subtitle: 'فصل ۸ تا ۱۱: پروژه محلی، Git، کار تیمی با GitHub و استقرار Preview/Production',
  },
  {
    id: 'part-4',
    order: 4,
    title: 'بخش ۴ · داده، API و ایجنت‌های هوشمند',
    subtitle: 'فصل ۱۲ تا ۱۴: ارتباط API، پایگاه داده PostgreSQL/Supabase و گردش‌کار AI',
  },
  {
    id: 'part-5',
    order: 5,
    title: 'بخش ۵ · مدیریت چرخه واقعی، QA و منابع',
    subtitle: 'فصل ۱۵ تا ۱۸: Notion، مطالعه موردی Dudly، امنیت، کیفیت و ۹۴ منبع',
  },
];

export interface ReadingTrack {
  id: string;
  title: string;
  audience: string;
  goal: string;
  chapterNumbers: number[];
  badge: string;
}

export const READING_TRACKS: ReadingTrack[] = [
  {
    id: 'owner',
    title: 'مسیر ۱ · مدیر کسب‌وکار و مالک محصول',
    audience: 'مدیران کارخانه، صاحبان کسب‌وکار و تصمیم‌گیرندگان غیربرنامه‌نویس',
    goal: 'درک مدل ذهنی وب، نوشتن درخواست دقیق، ارزیابی امنیت و گرفتن تصمیم درست بدون درگیر شدن در جزئیات کد.',
    chapterNumbers: [0, 1, 2, 5, 6, 7, 11, 13, 15, 16, 17, 18],
    badge: 'مدیریتی و تصمیم‌گیری',
  },
  {
    id: 'builder',
    title: 'مسیر ۲ · طراح و سازنده همراه AI',
    audience: 'افرادی که با Antigravity، Figma یا کتابخانه‌های UI صفحه و نمونه می‌سازند',
    goal: 'یادگیری گام‌به‌گام ساختار HTML/CSS/JS، سیستم طراحی، اجرای محلی، کار با شاخه‌های Git و Preview.',
    chapterNumbers: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 18],
    badge: 'ساخت و پیاده‌سازی',
  },
  {
    id: 'supervisor',
    title: 'مسیر ۳ · ناظر پروژه و کنترل‌کننده کیفیت',
    audience: 'مدیران پروژه، ناظران تیمی و افرادی که خروجی AI یا پیمانکار را بررسی و تأیید می‌کنند',
    goal: 'تسلط کامل بر PR، Notion، مرزبندی API و کلیدهای دیتابیس، چک‌لیست QA و جلوگیری از خطاهای پرهزینه.',
    chapterNumbers: [0, 2, 4, 6, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
    badge: 'نظارت و تضمین کیفیت',
  },
];
