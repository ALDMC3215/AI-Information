'use client';

import { useEffect, useState } from 'react';
import DotGrid from '../reactbits/DotGrid';

export default function HomeHeroArt() {
  const [motionOK, setMotionOK] = useState(false);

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

    syncMotion();
    mq?.addEventListener?.('change', syncMotion);

    return () => {
      mq?.removeEventListener?.('change', syncMotion);
    };
  }, []);

  if (!motionOK) {
    return null;
  }

  return (
    <DotGrid
      dotSize={4}
      gap={24}
      baseColor="#9B5A42"
      activeColor="#F4B85A"
      proximity={130}
      strength={0.4}
      bounce={0.55}
      tension={0.42}
      returnDuration={0.75}
      swell={0.7}
      stretch={0.3}
      glow={0.35}
      fade={0.35}
      opacity={0.46}
      intro={false}
      mouseInteraction={true}
      clickShock={false}
      dpr={1}
    />
  );
}
