'use client';

import { useEffect, useState } from 'react';
import DotGrid from '../reactbits/DotGrid';

export default function HomeHeroArt() {
  const [motionOK, setMotionOK] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const testWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        return Boolean(canvas.getContext('webgl2'));
      } catch {
        return false;
      }
    };

    const webglOk = testWebGL();
    const syncMotion = () => {
      setMotionOK(webglOk && !(mq?.matches ?? false));
    };
    const syncTheme = () => {
      setIsDark(document.documentElement.dataset.theme === 'dark');
    };

    syncMotion();
    syncTheme();

    mq?.addEventListener?.('change', syncMotion);
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      mq?.removeEventListener?.('change', syncMotion);
      observer.disconnect();
    };
  }, []);

  if (!motionOK) {
    return null;
  }

  return (
    <DotGrid
      dotSize={4}
      gap={22}
      baseColor={isDark ? '#3B5160' : '#A4B4AB'}
      activeColor={isDark ? '#55C8A9' : '#176B58'}
      proximity={130}
      strength={0.42}
      bounce={0.55}
      tension={0.42}
      returnDuration={0.75}
      swell={0.75}
      stretch={0.35}
      glow={0.35}
      fade={0.35}
      opacity={0.58}
      intro={false}
      mouseInteraction={true}
      clickShock={false}
      dpr={1}
    />
  );
}
