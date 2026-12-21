import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  SlidersHorizontal,
  Eye,
  X,
  CheckCircle2,
} from 'lucide-react';
import {
  PROJECTS,
  ROLE_LENSES,
  type ProjectItem,
  type WorkCategory,
} from '../data/portfolio';

type RoleKey = keyof typeof ROLE_LENSES;

const CATEGORIES: Array<{ id: WorkCategory; label: string }> = [
  { id: 'all', label: 'All Work' },
  { id: 'credit', label: 'Private Credit' },
  { id: 'payments', label: 'Payments & Disputes' },
  { id: 'securitization', label: 'Securitization' },
  { id: 'compliance', label: 'Compliance & Litigation' },
];

function toneClass(tone?: 'neutral' | 'brass' | 'emerald' | 'amber') {
  if (tone === 'brass') return 'text-[#d4b06a]';
  if (tone === 'emerald') return 'text-emerald-300';
  if (tone === 'amber') return 'text-amber-300';
  return 'text-[#f4f6f9]';
}

export default function WorkShowcase() {
  const [role, setRole] = useState<RoleKey>('all');
  const [category, setCategory] = useState<WorkCategory>('all');
  const [previewItem, setPreviewItem] = useState<ProjectItem | null>(null);

  const activeLens = ROLE_LENSES[role];

  const handleRoleSelect = (nextRole: RoleKey) => {
    setRole(nextRole);
    setCategory('all');
  };

  const visibleProjects = PROJECTS.filter((p) => {
    if (category !== 'all' && p.category !== category) return false;
    return true;
  }).sort((a, b) => {
    if (role === 'all') return Number(a.num) - Number(b.num);
    const aRec = activeLens.recommendedIds.includes(a.id as never) ? 0 : 1;
    const bRec = activeLens.recommendedIds.includes(b.id as never) ? 0 : 1;
    if (aRec !== bRec) return aRec - bRec;
    return Number(a.num) - Number(b.num);
  });

  return (
    <div className="space-y-10">
      {/* Recruiter Fast-Track Role Lens */}
      <div className="surface-card rounded-2xl p-5 sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#d4b06a]">
              Hiring Manager Fast-Track
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-medium tracking-tight text-[#f4f6f9]">
              Select the seat you&rsquo;re hiring for
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Target role lens">
            {(Object.keys(ROLE_LENSES) as RoleKey[]).map((key) => {
              const selected = role === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleRoleSelect(key)}
                  className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#d4b06a] text-[#141008] font-semibold'
                      : 'border border-white/10 bg-white/[0.03] text-[#b8c1cf] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {ROLE_LENSES[key].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-5 border-t border-white/[0.07] pt-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <p className="text-base font-medium text-[#f4f6f9]">{activeLens.headline}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#b8c1cf]">{activeLens.pitch}</p>
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {activeLens.focusTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#b8c1cf]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#d4b06a]/25 bg-[#d4b06a]/[0.05] p-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#d4b06a]">
              Recommended First Clicks
            </p>
            <div className="mt-2.5 space-y-2">
              {activeLens.recommendedIds.map((id) => {
                const item = PROJECTS.find((p) => p.id === id);
                if (!item) return null;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#07090d]/70 px-3 py-2.5 text-xs hover:border-[#d4b06a]/50 transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10.5px] text-[#d4b06a] mr-2">
                        {item.num}
                      </span>
                      <span className="font-medium text-[#f4f6f9] group-hover:text-white">
                        {item.shortTitle}
                      </span>
                    </div>
                    {item.external ? (
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#d4b06a]" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#d4b06a] transition-transform group-hover:translate-x-0.5" />
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7b8798]">
            Featured Work · Primary-Source Artifacts
          </p>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl tracking-tight text-[#f4f6f9]">
            Proof of work, not resume adjectives.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter projects by topic">
          <SlidersHorizontal className="mr-1 h-3.5 w-3.5 text-[#7b8798]" />
          {CATEGORIES.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c.id)}
                className={`min-h-[34px] rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border border-[#d4b06a] bg-[#d4b06a]/15 text-[#f4f6f9]'
                    : 'border border-white/10 bg-transparent text-[#7b8798] hover:border-white/25 hover:text-[#b8c1cf]'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
        {visibleProjects.map((item, idx) => {
          const isTopPriority =
            role !== 'all' && activeLens.recommendedIds.includes(item.id as never);
          const spanClass =
            visibleProjects.length >= 4 && idx < 2 ? 'md:col-span-3' : 'md:col-span-2';

          return (
            <article
              key={item.id}
              className={`surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6 ${spanClass} ${
                isTopPriority ? 'border-[#d4b06a]/45 bg-[#d4b06a]/[0.03]' : ''
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-medium text-[#d4b06a]">
                      {item.num}
                    </span>
                    <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-[#b8c1cf]">
                      {item.categoryLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {isTopPriority && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#d4b06a]/20 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#e4c37d]">
                        <Sparkles className="h-2.5 w-2.5" />
                        Top match
                      </span>
                    )}
                    {item.interactive && (
                      <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                        Interactive
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-4 font-serif text-2xl leading-snug text-[#f4f6f9]">
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="hover:text-[#d4b06a] transition-colors"
                  >
                    {item.title}
                  </a>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#b8c1cf]">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#d4b06a] mr-1.5">
                    Proves:
                  </span>
                  {item.proves}
                </p>

                {/* Mini Preview Metrics */}
                <div className="mt-4 grid grid-cols-1 gap-2 rounded-xl border border-white/[0.07] bg-[#07090d]/70 p-3 sm:grid-cols-3">
                  {item.previewStats.map((st) => (
                    <div key={st.label} className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#7b8798] truncate">
                        {st.label}
                      </div>
                      <div
                        className={`mt-0.5 font-mono text-xs font-medium tabular truncate ${toneClass(
                          st.tone
                        )}`}
                      >
                        {st.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/[0.06]">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {item.meta.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-[#7b8798]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-[#b8c1cf] hover:border-white/25 hover:text-white transition-colors cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#7b8798]" />
                    <span>30-sec brief</span>
                  </button>

                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-[#f4f6f9] hover:bg-[#d4b06a] hover:text-[#141008] transition-colors"
                  >
                    <span>{item.external ? 'Launch live tool' : 'Open brief & tool'}</span>
                    {item.external ? (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5" />
                    )}
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <p className="text-xs text-[#7b8798]">
        Educational analysis of public SEC filings, statutes, rules, and Joel Navar&rsquo;s own concluded matters. Not legal or investment advice; I am not an attorney.
      </p>

      {/* 30-Second Quick Preview Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewItem(null);
          }}
        >
          <div className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#0d1118] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[#d4b06a]">{previewItem.num}</span>
                  <span className="font-mono text-[11px] text-[#7b8798]">
                    {previewItem.categoryLabel}
                  </span>
                </div>
                <h3 className="mt-1.5 font-serif text-2xl text-[#f4f6f9]">
                  {previewItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#7b8798] hover:text-white cursor-pointer"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#b8c1cf]">{previewItem.summary}</p>

            <div className="mt-4 space-y-2 rounded-xl border border-white/[0.07] bg-[#07090d] p-4">
              <p className="font-mono text-[10.5px] uppercase tracking-widest text-[#d4b06a]">
                Key Findings Inside
              </p>
              {previewItem.highlights.map((h) => (
                <div key={h} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#b8c1cf]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-[#7b8798]">
                {previewItem.interactiveBadge}
              </span>
              <a
                href={previewItem.href}
                target={previewItem.external ? '_blank' : undefined}
                rel={previewItem.external ? 'noopener noreferrer' : undefined}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#d4b06a] px-4 py-2 text-xs font-semibold text-[#141008] hover:bg-[#e4c37d] transition-colors"
              >
                <span>{previewItem.external ? 'Open live grid' : 'Open full page'}</span>
                {previewItem.external ? (
                  <ArrowUpRight className="h-3.5 w-3.5" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" />
                )}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
