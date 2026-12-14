'use client';

import { useLayoutEffect, useState } from 'react';

const ACTIVATION_RATIO = 0.35;
const BOTTOM_THRESHOLD = 2;

function resolveActiveSection(ids: readonly string[]) {
  const marker = window.innerHeight * ACTIVATION_RATIO;
  const nearBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_THRESHOLD;

  if (nearBottom) return ids[ids.length - 1] ?? '';

  let current = ids[0] ?? '';
  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= marker) current = id;
  }
  return current;
}

export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0] ?? '');

  useLayoutEffect(() => {
    let frame = 0;

    const update = () => {
      const next = resolveActiveSection(ids);
      setActive((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);

  return active;
}
