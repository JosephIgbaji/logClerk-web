'use client';

import * as React from 'react';

interface TelemetryCluster {
  id: string;
  label: string;
  angleDeg: number;
  ring: number; // 0.32..0.85
  status: 'AVAILABLE' | 'IN_DEV' | 'PLANNED';
  latency: string;
}

const CLUSTERS: TelemetryCluster[] = [
  {
    id: 'endpoints',
    label: 'WIN / LINUX',
    angleDeg: -50,
    ring: 0.36,
    status: 'AVAILABLE',
    latency: '<150ms',
  },
  {
    id: 'identity',
    label: 'ACTIVE DIR',
    angleDeg: 20,
    ring: 0.48,
    status: 'AVAILABLE',
    latency: '<280ms',
  },
  {
    id: 'virtualization',
    label: 'PROXMOX / SYSLOG',
    angleDeg: 105,
    ring: 0.56,
    status: 'AVAILABLE',
    latency: '<420ms',
  },
  {
    id: 'firewalls',
    label: 'FORTIGATE / ASA',
    angleDeg: 175,
    ring: 0.72,
    status: 'IN_DEV',
    latency: 'ROADMAP',
  },
  {
    id: 'cloud',
    label: 'AWS / AZURE / GCP',
    angleDeg: 238,
    ring: 0.84,
    status: 'PLANNED',
    latency: 'PLANNED',
  },
  {
    id: 'msp',
    label: 'MSP TENANTS',
    angleDeg: -112,
    ring: 0.42,
    status: 'AVAILABLE',
    latency: '5-LAYER',
  },
];

export function TelemetryReachCanvas({
  activeClusterId,
}: {
  activeClusterId: string;
}): React.JSX.Element {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let rafId = 0;
    let angle = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const size = Math.max(260, Math.min(rect.width, rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.floor(rect.width * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const radius = size * 0.43;

      ctx.clearRect(0, 0, rect.width, rect.height);

      // Concentric radar rings
      const rings = [
        { frac: 0.34, label: '<150ms' },
        { frac: 0.56, label: '<500ms' },
        { frac: 0.78, label: '<1.0s' },
        { frac: 1.0, label: 'PERIMETER' },
      ];

      rings.forEach((r) => {
        ctx.strokeStyle = 'rgba(10, 8, 28, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * r.frac, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(82, 81, 102, 0.75)';
        ctx.font = '500 9px monospace';
        ctx.fillText(r.label, cx + 6, cy - radius * r.frac + 11);
      });

      // Crosshairs
      ctx.strokeStyle = 'rgba(10, 8, 28, 0.09)';
      ctx.beginPath();
      ctx.moveTo(cx - radius, cy);
      ctx.lineTo(cx + radius, cy);
      ctx.moveTo(cx, cy - radius);
      ctx.lineTo(cx, cy + radius);
      ctx.stroke();

      // Rotating telemetry radar sweep
      if (!prefersReducedMotion) {
        angle += 0.008;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        const sweepGrad = ctx.createLinearGradient(0, 0, radius, 0);
        sweepGrad.addColorStop(0, 'rgba(0, 51, 153, 0.22)');
        sweepGrad.addColorStop(1, 'rgba(0, 51, 153, 0.0)');
        ctx.fillStyle = sweepGrad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, radius, -0.35, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Central SOC Core
      ctx.fillStyle = '#0a081c';
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#003399';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx.stroke();

      // Cluster Nodes + Links to Core
      CLUSTERS.forEach((c) => {
        const rad = (c.angleDeg * Math.PI) / 180;
        const x = cx + Math.cos(rad) * radius * c.ring;
        const y = cy + Math.sin(rad) * radius * c.ring;
        const isActive = c.id === activeClusterId;

        ctx.strokeStyle = isActive
          ? '#e5582c'
          : c.status === 'AVAILABLE'
            ? 'rgba(0, 51, 153, 0.35)'
            : 'rgba(10, 8, 28, 0.16)';
        ctx.lineWidth = isActive ? 2 : 1;
        ctx.setLineDash(c.status === 'AVAILABLE' ? [] : [4, 4]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.setLineDash([]);

        if (isActive) {
          ctx.strokeStyle = 'rgba(229, 88, 44, 0.45)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x, y, 14 + Math.sin(angle * 4) * 3, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = isActive
          ? '#e5582c'
          : c.status === 'AVAILABLE'
            ? '#003399'
            : '#525166';
        ctx.beginPath();
        ctx.arc(x, y, isActive ? 6.5 : 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isActive ? '#0a081c' : '#525166';
        ctx.font = isActive ? '700 10px monospace' : '500 9px monospace';
        const alignRight = Math.cos(rad) < -0.25;
        ctx.textAlign = alignRight ? 'right' : 'left';
        ctx.fillText(
          `${c.label} · ${c.latency}`,
          x + (alignRight ? -11 : 11),
          y + 3,
        );
      });
      ctx.textAlign = 'left';

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [activeClusterId]);

  return (
    <div className="relative flex aspect-square w-full max-w-[480px] flex-col items-center justify-center rounded-2xl border border-[#0a081c]/14 bg-[#ecf1e5] p-4 shadow-sm">
      <div className="flex w-full items-center justify-between border-b border-[#0a081c]/10 pb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#525166]">
        <span>TELEMETRY COVERAGE RADAR</span>
        <span className="text-[#003399]">LIVE + ROADMAP</span>
      </div>
      <div className="relative h-full w-full flex-1">
        <canvas
          ref={canvasRef}
          aria-label="Interactive SOC telemetry coverage disc"
          className="h-full w-full"
        />
      </div>
      <div className="flex w-full items-center justify-between border-t border-[#0a081c]/10 pt-2.5 font-mono text-[10px] text-[#525166]">
        <span>● SOLID: AVAILABLE NOW</span>
        <span>◌ DASHED: IN DEV / PLANNED</span>
      </div>
    </div>
  );
}
