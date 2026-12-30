'use client';

import { useState } from 'react';
import Stepper, { Step } from '../reactbits/Stepper';
import StatusMark, { type StatusMarkStatus } from '../reactbits/StatusMark';

interface StepLink {
  label: string;
  path: string;
}

interface BlueprintStage {
  stepTitle: string;
  fullTitle: string;
  desc: string;
  decisionPoint: string;
  status: StatusMarkStatus;
  statusLabel: string;
  links: StepLink[];
}

const STAGES: BlueprintStage[] = [
  {
    stepTitle: 'مسئله',
    fullTitle: 'مرحله ۱ · تعریف مسئله و مرز پروژه (فصل ۰ تا ۲)',
    desc: 'پیش از باز کردن هر ابزار کدنویسی، مشخص می‌کنیم کاربر کیست، آیا پروژه سرور می‌خواهد یا ایستا است، و چطور از داده ساختگی کارخانه شروع کنیم.',
    decisionPoint: 'تصمیم انسانی: آیا این کار یک صفحه ایستا می‌خواهد یا حساب کاربری و دیتابیس؟',
    status: 'done',
    statusLabel: 'مرز روشن و کم‌ریسک',
    links: [
      { label: 'فصل ۰: شروع', path: 'learn/00-start/' },
      { label: 'فصل ۱: فایل و مرورگر', path: 'learn/01-files-browser/' },
      { label: 'فصل ۲: معماری وب', path: 'learn/02-how-web-works/' },
    ],
  },
  {
    stepTitle: 'طراحی',
    fullTitle: 'مرحله ۲ · اسکلت، ظاهر، فریم‌ورک و سیستم طراحی (فصل ۳، ۴ و ۷)',
    desc: 'با HTML/CSS/JS و تفاوت کتابخانه با فریم‌ورک آشنا می‌شوید و طرح خطی و سیستم طراحی خوانا برای موبایل ۳۹۰px تعریف می‌کنید.',
    decisionPoint: 'تصمیم انسانی: صفحه ساده بدون فریم‌ورک سنگین یا برنامه چندصفحه‌ای؟',
    status: 'done',
    statusLabel: 'سلسله‌مراتب UI مشخص',
    links: [
      { label: 'فصل ۳: HTML/CSS/JS', path: 'learn/03-html-css-js/' },
      { label: 'فصل ۴: فریم‌ورک‌ها', path: 'learn/04-languages-frameworks/' },
      { label: 'فصل ۷: UI/UX و سیستم طراحی', path: 'learn/07-ui-ux-design-system/' },
    ],
  },
  {
    stepTitle: 'پرامپت',
    fullTitle: 'مرحله ۳ · پرامپت دقیق، ابزارهای AI و اجرای محلی (فصل ۵، ۶ و ۸)',
    desc: 'بریف ۱۰ جزئی بدون ابهام می‌نویسید، مجوز ابزارهای ایجنت را کنترل می‌کنید و اولین نسخه نمونه را روی سیستم خودتان آزمایش می‌کنید.',
    decisionPoint: 'تصمیم انسانی: کنترل دسترسی فایل/ترمینال ایجنت پیش از اجرای هر دستور.',
    status: 'running',
    statusLabel: 'کنترل دسترسی فعال',
    links: [
      { label: 'فصل ۵: ابزارهای AI', path: 'learn/05-ai-tools-ide/' },
      { label: 'فصل ۶: مهندسی پرامپت', path: 'learn/06-prompt-engineering/' },
      { label: 'فصل ۸: پروژه محلی', path: 'learn/08-first-local-project/' },
    ],
  },
  {
    stepTitle: 'Git و PR',
    fullTitle: 'مرحله ۴ · Git، شاخه‌های تیمی و نسخه آزمایشی Preview (فصل ۹ تا ۱۱ و ۱۵)',
    desc: 'هر تسک را در Notion ثبت می‌کنید، روی Branch جدا کار را پیش می‌برید، PR می‌سازید و قبل از main روی لینک Preview می‌سنجید.',
    decisionPoint: 'تصمیم انسانی: هیچ تغییری بدون مشاهده Diff و تست Preview وارد main نشود.',
    status: 'running',
    statusLabel: 'بازبینی روی Preview',
    links: [
      { label: 'فصل ۹: Git از صفر', path: 'learn/09-git-github-basics/' },
      { label: 'فصل ۱۰: کار تیمی PR', path: 'learn/10-git-daily-team/' },
      { label: 'فصل ۱۱: انتشار وب', path: 'learn/11-hosting-deploy/' },
    ],
  },
  {
    stepTitle: 'انتشار/QA',
    fullTitle: 'مرحله ۵ · API، پایگاه داده ایمن، چرخه Dudly و QA نهایی (فصل ۱۲ تا ۱۸)',
    desc: 'کلیدهای سرور را جدا می‌کنید، قوانین RLS و تایید انسانی ایجنت را می‌بندید و با چک‌لیست QA محصول امن تحویل می‌دهید.',
    decisionPoint: 'تصمیم انسانی: تایید مالک برای انتشار نهایی، Backup و کنترل RLS.',
    status: 'done',
    statusLabel: 'آماده بهره‌برداری امن',
    links: [
      { label: 'فصل ۱۲: API', path: 'learn/12-api-basics/' },
      { label: 'فصل ۱۳: دیتابیس و RLS', path: 'learn/13-database-supabase/' },
      { label: 'فصل ۱۶: مطالعه موردی Dudly', path: 'learn/16-case-study-dudly/' },
      { label: 'فصل ۱۷: کنترل کیفیت و امنیت', path: 'learn/17-qa-security-maintenance/' },
    ],
  },
];

interface HomeBlueprintStepperProps {
  baseUrl: string;
}

export default function HomeBlueprintStepper({ baseUrl }: HomeBlueprintStepperProps) {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const [step, setStep] = useState(1);

  return (
    <div style={{ marginTop: '16px' }}>
      <Stepper
        step={step}
        onStepChange={(next) => setStep(next <= STAGES.length ? next : 1)}
        onFinalStepCompleted={() => setStep(1)}
        theme="auto"
        frame={true}
        radius={16}
        width="100%"
        backButtonText="مرحله قبل"
        nextButtonText="مرحله بعد"
        completeButtonText="بازگشت به مرحله ۱"
        indicator="numbers"
      >
        {STAGES.map((stage, i) => (
          <Step key={stage.stepTitle} title={stage.stepTitle}>
            <div
              className="demo-stage"
              style={{
                display: 'grid',
                gap: '12px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <strong style={{ fontSize: '1.02rem', color: 'var(--ink-primary)' }}>{stage.fullTitle}</strong>
                <StatusMark
                  status={stage.status}
                  label={stage.statusLabel}
                  size={18}
                  doneColor="var(--accent-forest)"
                  color="var(--ink-secondary)"
                  strike={false}
                  statusLabels={{
                    pending: 'در انتظار',
                    running: 'در حال کنترل',
                    done: 'تاییدشده',
                    failed: 'نیازمند اصلاح',
                    cancelled: 'لغوشده',
                  }}
                />
              </div>

              <p style={{ margin: 0 }}>{stage.desc}</p>

              <div
                className="callout"
                style={{
                  padding: '10px 14px',
                  maxWidth: 'none',
                  background: 'var(--bg-inset)',
                }}
              >
                <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--accent-ink)' }}>
                  {stage.decisionPoint}
                </span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {stage.links.map((lnk) => (
                  <a key={lnk.path} href={`${cleanBase}${lnk.path}`} className="btn btn-sm">
                    {lnk.label}
                  </a>
                ))}
                <span className="meta-text" style={{ marginInlineStart: 'auto', alignSelf: 'center', fontSize: '0.84rem' }}>
                  ایستگاه {String(i + 1).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])} از ۵
                </span>
              </div>
            </div>
          </Step>
        ))}
      </Stepper>
    </div>
  );
}
