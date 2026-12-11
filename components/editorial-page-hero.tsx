import * as React from 'react';

interface EditorialPageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  metaItems?: { label: string; value: string }[];
  actions?: React.ReactNode;
}

export function EditorialPageHero({
  eyebrow,
  title,
  highlight,
  description,
  metaItems,
  actions,
}: EditorialPageHeroProps): React.JSX.Element {
  return (
    <section
      data-dark-hero="true"
      className="relative overflow-hidden border-b border-white/10 bg-[#0a081c] pb-16 pt-28 text-[#fffbfa] sm:pb-20 sm:pt-32"
    >
      {/* Subtle Cobalt + Cyan radial telemetry field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 78% 20%, rgba(0, 51, 153, 0.34), transparent 65%), radial-gradient(ellipse 45% 45% at 15% 85%, rgba(151, 226, 232, 0.12), transparent 60%)',
        }}
      />

      {/* Subtle hairline coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,251,250,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,251,250,0.4) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="lc-container relative space-y-8">
        <div className="max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#97e2e8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e5582c]" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="lc-subhero-h1 text-[#fffbfa]">
            {title}
            {highlight ? (
              <>
                {' '}
                <span className="text-[#97e2e8]">{highlight}</span>
              </>
            ) : null}
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-[#fffbfa]/74 sm:text-base">
            {description}
          </p>

          {actions ? (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {actions}
            </div>
          ) : null}
        </div>

        {metaItems && metaItems.length > 0 ? (
          <div className="grid gap-px overflow-hidden rounded-xl border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
            {metaItems.map((item) => (
              <div key={item.label} className="bg-[#0e0c26]/95 px-5 py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#97e2e8]/80">
                  {item.label}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#fffbfa]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
