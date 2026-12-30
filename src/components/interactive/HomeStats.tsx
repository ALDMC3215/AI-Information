'use client';

import CountUp from '../reactbits/CountUp';

interface HomeStatsProps {
  chaptersCount: number;
  lessonsCount: number;
  demosCount: number;
  resourcesCount: number;
  clickableCount: number;
}

const toFa = (n: number) => String(n).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

export default function HomeStats({
  chaptersCount,
  lessonsCount,
  demosCount,
  resourcesCount,
  clickableCount,
}: HomeStatsProps) {
  return (
    <div
      className="home-stats"
      style={{
        marginTop: '24px',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
        gap: '10px',
      }}
    >
      <div className="info-card">
        <strong className="num-fa" style={{ fontSize: '1.35rem', display: 'block', color: 'var(--ink-primary)' }}>
          <CountUp from={0} to={chaptersCount} duration={0.85} suffix=" فصل" persianDigits={true} />
        </strong>
        <small>از فصل ۰ تا ۱۸ با ۳ سطح مشخص</small>
      </div>
      <div className="info-card">
        <strong className="num-fa" style={{ fontSize: '1.35rem', display: 'block', color: 'var(--ink-primary)' }}>
          <CountUp from={0} to={lessonsCount} duration={1.05} suffix=" درس" persianDigits={true} />
        </strong>
        <small>لینک مستقیم به تک‌تک مباحث</small>
      </div>
      <div className="info-card">
        <strong className="num-fa" style={{ fontSize: '1.35rem', display: 'block', color: 'var(--ink-primary)' }}>
          <CountUp from={0} to={demosCount} duration={0.95} suffix=" دمو" persianDigits={true} />
        </strong>
        <small>شبیه‌سازی امن بدون اجرای آزاد کد</small>
      </div>
      <div className="info-card">
        <strong className="num-fa" style={{ fontSize: '1.35rem', display: 'block', color: 'var(--ink-primary)' }}>
          <CountUp from={0} to={resourcesCount} duration={1.15} suffix=" منبع" persianDigits={true} />
        </strong>
        <small>{toFa(clickableCount)} لینک عمومی پاک‌سازی‌شده</small>
      </div>
    </div>
  );
}
