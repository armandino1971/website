import { ReactNode } from 'react';

export interface ToolHeroStat {
  value: string;
  label: string;
}

interface ToolHeroBannerProps {
  badge: string;
  title: string;
  description: string;
  stats?: ToolHeroStat[];
  actions?: ReactNode;
  rightSlot?: ReactNode;
  bottomSlot?: ReactNode;
  topSlot?: ReactNode;
  asHeading?: 'h1' | 'h2';
}

export function ToolHeroBanner({
  badge,
  title,
  description,
  stats,
  actions,
  rightSlot,
  bottomSlot,
  topSlot,
  asHeading = 'h1',
}: ToolHeroBannerProps) {
  const HeadingTag = asHeading;

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800/80 shadow-lg bg-white">
      <div
        className="bg-[#1E2229] text-white p-6 sm:p-8 lg:p-10 border-b-4 border-[#D75700]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 85%, rgba(215, 87, 0, 0.14) 0%, transparent 45%), radial-gradient(circle at 88% 20%, rgba(249, 115, 0, 0.08) 0%, transparent 40%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: 'auto, auto, 32px 32px, 32px 32px',
        }}
      >
        {topSlot && <div className="mb-5">{topSlot}</div>}

        <div
          className={
            rightSlot
              ? 'flex flex-col lg:flex-row lg:items-center justify-between gap-7'
              : 'max-w-4xl space-y-4'
          }
        >
          <div className={rightSlot ? 'space-y-4 max-w-2xl' : 'space-y-4'}>
            <div className="inline-flex items-center px-3 py-1 rounded bg-[#D75700] text-white font-mono text-[11px] font-bold uppercase tracking-widest">
              {badge}
            </div>

            <HeadingTag className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white uppercase tracking-tight leading-tight">
              {title}
            </HeadingTag>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-3xl">
              {description}
            </p>

            {stats && stats.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-white/15 max-w-xl">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-mono font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
                      {stat.value}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-gray-300 mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {actions && <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div>}
          </div>

          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>

      {bottomSlot}
    </div>
  );
}
