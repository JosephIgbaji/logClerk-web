'use client';

import * as React from 'react';

interface ThreatNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  kind: 'hub' | 'alert' | 'sensor';
}

export function HeroThreatMeshCanvas(): React.JSX.Element {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const mouse = { x: -9999, y: -9999, active: false };
    let nodes: ThreatNode[] = [];

    const seedNodes = () => {
      const count = Math.min(
        72,
        Math.max(36, Math.floor((width * height) / 21000)),
      );
      const next: ThreatNode[] = [];
      for (let i = 0; i < count; i += 1) {
        const mod = i % 11;
        const kind: ThreatNode['kind'] =
          mod === 0 ? 'alert' : mod % 3 === 0 ? 'hub' : 'sensor';
        next.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: kind === 'alert' ? 3.2 : kind === 'hub' ? 2.4 : 1.5,
          kind,
        });
      }
      nodes = next;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const onPointerLeave = () => {
      mouse.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    let tick = 0;

    const renderFrame = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric SOC telemetry bloom
      const glow = ctx.createRadialGradient(
        width * 0.72,
        height * 0.34,
        20,
        width * 0.72,
        height * 0.34,
        Math.max(width, height) * 0.55,
      );
      glow.addColorStop(0, 'rgba(0, 51, 153, 0.28)');
      glow.addColorStop(0.55, 'rgba(151, 226, 232, 0.05)');
      glow.addColorStop(1, 'rgba(10, 8, 28, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const linkDist = 155;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 14 && dist < 210) {
              const pull = (1 - dist / 210) * 0.015;
              n.x += dx * pull;
              n.y += dy * pull;
            }
          }
        }
      }

      // Draw telemetry mesh links
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.24;
            const isAlertEdge = a.kind === 'alert' || b.kind === 'alert';
            ctx.strokeStyle = isAlertEdge
              ? `rgba(229, 88, 44, ${alpha * 1.15})`
              : `rgba(151, 226, 232, ${alpha})`;
            ctx.lineWidth = isAlertEdge ? 1 : 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            // Traveling telemetry pulse on hub edges
            if (
              !prefersReducedMotion &&
              a.kind === 'hub' &&
              b.kind === 'hub' &&
              dist > 60
            ) {
              const t = (tick * 0.55 + (i + j) * 0.13) % 1;
              const px = a.x + (b.x - a.x) * t;
              const py = a.y + (b.y - a.y) * t;
              ctx.fillStyle = 'rgba(151, 226, 232, 0.75)';
              ctx.beginPath();
              ctx.arc(px, py, 1.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // Draw endpoint/hub/alert nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (n.kind === 'alert') {
          const pulse = 5 + Math.sin(tick * 2.4 + i) * 3;
          ctx.strokeStyle = 'rgba(229, 88, 44, 0.38)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, pulse, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle =
          n.kind === 'alert'
            ? '#e5582c'
            : n.kind === 'hub'
              ? '#97e2e8'
              : 'rgba(255, 251, 250, 0.58)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
