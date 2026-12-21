import { useState } from 'react';
import { ChevronDown, ChevronUp, GraduationCap, Briefcase, BookOpen } from 'lucide-react';
import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../data/portfolio';

export default function CapabilitiesAndHistory() {
  const [activeSkillTab, setActiveSkillTab] = useState(0);
  const [historyTab, setHistoryTab] = useState<'timeline' | 'story'>('timeline');
  const [expandedRole, setExpandedRole] = useState<number>(0);

  return (
    <div className="space-y-20">
      {/* Capabilities Section */}
      <section id="capabilities" className="prose-section border-t border-white/[0.07] pt-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7b8798]">
              Capabilities
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl tracking-tight text-[#f4f6f9]">
              What I bring to a credit &amp; risk team.
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Skill category">
            {SKILL_GROUPS.map((g, i) => (
              <button
                key={g.group}
                type="button"
                role="tab"
                aria-selected={activeSkillTab === i}
                onClick={() => setActiveSkillTab(i)}
                className={`min-h-[34px] rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  activeSkillTab === i
                    ? 'bg-[#d4b06a] text-[#141008] font-semibold'
                    : 'border border-white/10 bg-white/[0.02] text-[#b8c1cf] hover:text-white'
                }`}
              >
                {g.group}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((g, i) => {
            const focused = activeSkillTab === i;
            return (
              <div
                key={g.group}
                onClick={() => setActiveSkillTab(i)}
                className={`surface-card rounded-2xl p-5 transition-all cursor-pointer ${
                  focused
                    ? 'border-[#d4b06a]/50 bg-[#d4b06a]/[0.04]'
                    : 'opacity-85 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#f4f6f9]">{g.group}</h3>
                  <span className="font-mono text-[11px] text-[#d4b06a]">0{i + 1}</span>
                </div>
                <ul className="mt-3.5 space-y-2">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs leading-relaxed text-[#b8c1cf]"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                          focused ? 'bg-[#d4b06a]' : 'bg-white/25'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Experience & Story Section */}
      <section id="experience" className="prose-section border-t border-white/[0.07] pt-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7b8798]">
              Background
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl tracking-tight text-[#f4f6f9]">
              From building websites to reading the fine print.
            </h2>
          </div>

          <div
            className="inline-flex rounded-lg border border-white/10 bg-white/[0.02] p-1"
            role="tablist"
            aria-label="Background view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={historyTab === 'timeline'}
              onClick={() => setHistoryTab('timeline')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                historyTab === 'timeline'
                  ? 'bg-[#d4b06a] text-[#141008] font-semibold'
                  : 'text-[#b8c1cf] hover:text-white'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>Experience &amp; Education</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={historyTab === 'story'}
              onClick={() => setHistoryTab('story')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                historyTab === 'story'
                  ? 'bg-[#d4b06a] text-[#141008] font-semibold'
                  : 'text-[#b8c1cf] hover:text-white'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Read Full Story</span>
            </button>
          </div>
        </div>

        {historyTab === 'timeline' ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
            <div className="space-y-3">
              {EXPERIENCE.map((exp, idx) => {
                const isOpen = expandedRole === idx;
                return (
                  <div
                    key={`${exp.period}-${exp.role}`}
                    className={`surface-card rounded-xl transition-colors ${
                      isOpen ? 'border-white/20 bg-white/[0.035]' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedRole(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] text-[#d4b06a]">{exp.period}</div>
                        <div className="mt-1 text-base font-semibold text-[#f4f6f9]">
                          {exp.role}
                        </div>
                        <div className="mt-0.5 text-xs text-[#7b8798]">{exp.org}</div>
                      </div>
                      <span className="mt-1 rounded-md border border-white/10 p-1.5 text-[#7b8798]">
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-white/[0.07] px-4 pb-5 pt-3.5 sm:px-5">
                        <ul className="space-y-2">
                          {exp.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#b8c1cf]"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4b06a]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="space-y-4">
              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#d4b06a]">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education</span>
                </div>
                <div className="mt-4 space-y-4">
                  {EDUCATION.map((ed) => (
                    <div
                      key={ed.degree}
                      className="border-b border-white/[0.07] pb-4 last:border-0 last:pb-0"
                    >
                      <div className="font-mono text-[11px] text-[#7b8798]">{ed.period}</div>
                      <div className="mt-1 text-sm font-semibold text-[#f4f6f9]">{ed.degree}</div>
                      <div className="mt-0.5 text-xs text-[#b8c1cf]">{ed.school}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="surface-card rounded-2xl p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7b8798]">
                  Operating Philosophy
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#b8c1cf]">
                  A right or covenant you cannot trace to the primary text is just a hunch. Whether auditing a consumer credit file, normalizing borrower EBITDA, or answering a dispute deadline, the record comes first.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div id="story" className="mt-8 surface-card rounded-2xl p-6 sm:p-8">
            <div className="max-w-3xl space-y-4 text-[15.5px] leading-relaxed text-[#b8c1cf]">
              <p>
                I was in high school, under 18, and couldn&rsquo;t earn much through ordinary jobs. Bitcoin faucets &mdash; sites that hand out small amounts of Bitcoin to visitors &mdash; were popular, so I{' '}
                <strong className="text-[#f4f6f9]">built one and ran Google AdSense ads on it</strong>, collecting the ad revenue. Designing the site, growing traffic through SEO and social media, and watching what each change did to revenue was my first lesson in treating a business as a system you can measure.
              </p>
              <p>
                From there I moved through operations &mdash; managing a warehouse in San Diego &mdash; and into automotive sales at{' '}
                <strong className="text-[#f4f6f9]">Dick Poe Motors</strong> in El Paso. The job was selling vehicles and, just as much, the financing behind each sale: preparing and structuring 15&ndash;20 credit applications a week, working through prime and subprime lender stipulations, verifying identity under the FTC Red Flags Rule, and reviewing TILA disclosures with customers. I ranked #1 among my recruiting class, and that is where I learned how much of a transaction rides on the credit file.
              </p>
              <p>
                In January 2024 I joined Sand &amp; Sea Realty as a{' '}
                <strong className="text-[#f4f6f9]">licensed California real estate agent</strong> (DRE #02122544), managing contracts, leases, loan pre-approvals, and escrow compliance alongside mortgage underwriters. That year I also earned my BBA at San Diego State and began independent credit and regulatory analysis: consumer-credit compliance audits across{' '}
                <strong className="text-[#f4f6f9]">FCRA, FDCPA, TILA, and Reg E</strong>, tradeline and Metro 2 dispute review, and research in PACER and SEC EDGAR. Alongside it I have represented myself in concluded consumer and credit disputes &mdash; documented in Case Study 05.
              </p>
              <p>
                I completed my <strong className="text-[#f4f6f9]">MBA at William Jewell College</strong> in December 2026. I am now looking for a credit risk, underwriting, dispute operations, or compliance role where careful reading of the primary documents is the job.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
