'use client';

import * as React from 'react';

export function EditorialCursor(): React.JSX.Element | null {
  const dotRef = React.useRef<HTMLDivElement | null>(null);
  const ringRef = React.useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = React.useState(false);

  React.useEffect(() => {
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)',
    ).matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('lc-editorial-cursor-active');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let hovered = false;
    let visible = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;
      const el = e.target as HTMLElement | null;
      hovered = Boolean(
        el && el.closest('a, button, [role="button"], input, select, textarea'),
      );
    };

    const onLeave = () => {
      visible = false;
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${targetX - 3.5}px, ${targetY - 3.5}px, 0)`;
      }
      if (ringRef.current) {
        const size = hovered ? 42 : 28;
        ringRef.current.style.opacity = visible ? '1' : '0';
        ringRef.current.style.width = `${size}px`;
        ringRef.current.style.height = `${size}px`;
        ringRef.current.style.transform = `translate3d(${ringX - size / 2}px, ${ringY - size / 2}px, 0)`;
        ringRef.current.style.borderColor = hovered
          ? '#e5582c'
          : 'rgba(0, 51, 153, 0.55)';
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('lc-editorial-cursor-active');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-[7px] w-[7px] rounded-full bg-[#e5582c] opacity-0 transition-opacity duration-200"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-7 w-7 rounded-full border border-[#003399]/55 opacity-0 transition-[width,height,border-color,opacity] duration-150"
      />
    </>
  );
}
