'use client';

import { useState } from 'react';
import RubberSegment from '../reactbits/RubberSegment';
import StatusMark from '../reactbits/StatusMark';
import AgentGate, { type AccessDecision, type AccessScope } from '../reactbits/AgentGate';

type WorkflowMode = 'draft' | 'action';

export default function AgentApprovalShowcase() {
  const [mode, setMode] = useState<WorkflowMode>('action');
  const [decision, setDecision] = useState<AccessDecision>(null);
  const [scope, setScope] = useState<AccessScope>('once');

  const statusKind =
    mode === 'draft'
      ? 'done'
      : decision === 'allow'
        ? 'done'
        : decision === 'deny'
          ? 'failed'
          : 'running';

  const statusText =
    mode === 'draft'
      ? 'پیش‌نویس آماده و بدون اثر بیرونی'
      : decision === 'allow'
        ? `تأیید انسانی ثبت شد (${scope === 'once' ? 'فقط همین نوبت' : 'همین نشست'})`
        : decision === 'deny'
          ? 'اقدام بیرونی مسدود و متوقف شد'
          : 'متوقف در دروازه تأیید انسانی...';

  const whyText =
    mode === 'draft'
      ? 'در مسیر پیش‌نویس، ایجنت فقط داده نمونه را می‌خواند و خلاصه شیفت را روی صفحه تولید می‌کند؛ هیچ پیام واقعی یا تغییر دیتابیسی انجام نمی‌شود.'
      : decision === 'allow'
        ? 'پس از کلیک «تأیید اجرا»، مسئولیت اقدام روشن است و دامنه مجوز (یک‌بار یا همین نشست) دقیقاً مطابق انتخاب مدیر ثبت می‌شود.'
        : decision === 'deny'
          ? 'رد کردن اقدام جلوی ارسال ناخواسته یا تغییر مالی را گرفت؛ بدون تایید انسانی، مدل نباید خودسرانه اقدام بیرونی انجام دهد.'
          : 'ایجنت‌های قابل اتکا پیش از ارسال پیام به مشتری، تغییر قیمت یا اجرای دستور حساس، متوقف می‌شوند و از شما اجازه شفاف می‌گیرند.';

  return (
    <div style={{ display: 'grid', gap: '14px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
        }}
      >
        <RubberSegment
          aria-label="انتخاب مسیر ایجنت گزارش شیفت"
          value={mode}
          onChange={(val) => {
            setMode(val as WorkflowMode);
            setDecision(null);
          }}
          size="md"
          equalSlots={false}
          draggable={false}
          items={[
            { value: 'action', label: 'دروازه تأیید حساس' },
            { value: 'draft', label: 'پیش‌نویس خواندنی' },
          ]}
        />

        <StatusMark
          status={statusKind}
          label={statusText}
          size={20}
          doneColor="var(--status-success)"
          errorColor="var(--status-error)"
          color="var(--brand-violet)"
          strike={false}
          statusLabels={{
            pending: 'در انتظار',
            running: 'در انتظار تصمیم مدیر',
            done: 'انجام شد',
            failed: 'مسدود شد',
            cancelled: 'لغو شد',
          }}
        />
      </div>

      {mode === 'draft' ? (
        <div className="demo-stage" style={{ display: 'grid', gap: '10px' }}>
          <div className="callout callout-success" style={{ padding: '12px 14px', maxWidth: 'none' }}>
            <strong>۱. خواندن داده نمونه شیفت صبح:</strong>{' '}
            ۴۸ تن گندم ورودی ← ۳۷٫۴ تن آرد نول تولیدی · یک توقف ۱۸ دقیقه‌ای خط بوجاری ثبت شده است.
          </div>
          <div className="info-card" style={{ padding: '12px 14px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
              <strong>۲. پیش‌نویس گزارش برای سرپرست (داده نمونه)</strong>
              <span className="status-pill status-pill--success">فقط خواندن (Read-only)</span>
            </div>
            <p style={{ fontSize: '0.92rem' }}>
              «گزارش شیفت: تولید امروز به مقدار ۳۷٫۴ تن ثبت شد. علت توقف ۱۸ دقیقه‌ای، بازرسی توری سرند بود و نیاز به ارسال پیام به مشتری وجود ندارد.»
            </p>
          </div>
        </div>
      ) : (
        <div className="demo-stage" style={{ display: 'grid', gap: '14px', minWidth: 0, maxWidth: '100%' }}>
          <div
            style={{
              display: 'grid',
              gap: '8px',
              minWidth: 0,
              padding: '10px 14px',
              borderRadius: '10px',
              background: 'var(--bg-inset)',
              border: '1px solid var(--border-functional)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              <span className="status-pill status-pill--warn">نیازمند اجازه مدیر</span>
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                ایجنت گزارش داد سفارش شماره ORD-4022 دو ساعت تأخیر دارد و ابزار «ارسال پیام» را پیشنهاد کرده است:
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', width: '100%', minWidth: 0 }}>
            <AgentGate
              title="ارسال پیامک اطلاع‌رسانی تأخیر به مشتری؟"
              description="پیش‌نویس آماده ارسال به ۱ مشتری نمونه است (فقط شبیه‌سازی امن)."
              decision={decision}
              defaultScope={scope}
              onScopeChange={setScope}
              onDecision={(d, sc) => {
                setScope(sc);
                setDecision(d);
              }}
              labels={{
                once: 'فقط همین بار',
                session: 'در همین نشست',
                allow: 'تأیید و ثبت مجوز',
                deny: 'رد اقدام',
                allowedTitle: 'اجازه ارسال ثبت شد (شبیه‌سازی)',
                deniedTitle: 'ارسال متوقف شد',
                onceDesc: 'محدود به همین پیش‌نویس تکی · بدون ارسال واقعی',
                sessionDesc: 'مجاز فقط در همین نشست نمونه کاری',
                deniedDesc: 'پیش‌نویس بدون ارسال در حالت بررسی انسانی ماند',
                undo: 'بازگردانی تصمیم',
                durationLabel: 'محدوده زمانی مجوز',
              }}
            />
          </div>
        </div>
      )}

      <div className="demo-why" aria-live="polite" style={{ marginTop: 0 }}>
        <strong>چرا؟</strong> {whyText}
      </div>
    </div>
  );
}
