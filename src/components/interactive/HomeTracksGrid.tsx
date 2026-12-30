'use client';

import SpotlightCard from '../reactbits/SpotlightCard';

interface TrackChapterLink {
  slug: string;
  numberFa: string;
  title: string;
  href: string;
}

export interface SerializedTrack {
  id: string;
  badge: string;
  title: string;
  audience: string;
  goal: string;
  chapters: TrackChapterLink[];
}

interface HomeTracksGridProps {
  tracks: SerializedTrack[];
}

export default function HomeTracksGrid({ tracks }: HomeTracksGridProps) {
  return (
    <div
      className="tracks-grid"
      style={{
        marginTop: '16px',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: '14px',
      }}
    >
      {tracks.map((track) => (
        <SpotlightCard
          key={track.id}
          theme="auto"
          lift={true}
          spotlightSize={220}
          intensity={0.2}
          borderGlow={0.85}
          style={{
            borderRadius: '14px',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            minWidth: 0,
          }}
        >
          <span className="badge badge-level-start" style={{ alignSelf: 'flex-start' }}>
            {track.badge}
          </span>
          <h3 style={{ margin: 0 }}>{track.title}</h3>
          <p style={{ fontSize: '0.9rem', margin: 0 }}>
            <strong>مخاطب:</strong> {track.audience}
          </p>
          <p style={{ fontSize: '0.9rem', margin: 0 }}>{track.goal}</p>
          <div
            style={{
              marginTop: 'auto',
              paddingTop: '10px',
              borderBlockStart: '1px dashed var(--border-functional)',
            }}
          >
            <small style={{ display: 'block', marginBottom: '6px' }}>فصل‌های پیشنهادی:</small>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {track.chapters.map((ch) => (
                <a
                  key={ch.slug}
                  href={ch.href}
                  className="badge"
                  style={{ textDecoration: 'none', fontSize: '0.8125rem' }}
                  title={ch.title}
                >
                  فصل {ch.numberFa}
                </a>
              ))}
            </div>
          </div>
        </SpotlightCard>
      ))}
    </div>
  );
}
