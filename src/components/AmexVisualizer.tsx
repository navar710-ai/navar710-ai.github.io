import { useState } from 'react';
import { ArrowRight, Building2, Scale, Layers } from 'lucide-react';

const STEPS = [
  {
    id: 1,
    entity: 'American Express National Bank (AENB)',
    role: 'Sponsor & Originator',
    cik: '—',
    detail:
      'Issues the credit cards and originates the cardmember receivables. Transfers receivables to RFC III under a receivables purchase agreement.',
    tag: 'Step 1 · Bank → Depositor',
  },
  {
    id: 2,
    entity: 'American Express Receivables Financing Corp. III LLC (RFC III)',
    role: 'Depositor & Transferor',
    cik: '0001283434',
    detail:
      'Special-purpose depositor that acquires receivables from AENB and conveys them “without recourse” to the Lending Trust under a pooling and servicing agreement.',
    tag: 'Step 2 · Depositor → Trust',
  },
  {
    id: 3,
    entity: 'American Express Credit Account Master Trust (“Lending Trust”)',
    role: 'Issuing Entity',
    cik: '0001003509',
    detail:
      'Holds the pool and issues Class A and Class B certificates in series directly to investors. Single-trust design — no separate note-issuing trust or indenture.',
    tag: 'Step 3 · Trust → Investors',
  },
  {
    id: 4,
    entity: 'Servicer, Trustee & Consolidating Parent',
    role: 'TRS (Servicer) · BNY Mellon (Trustee) · Amex Parent (CIK 0000004962)',
    cik: '0000004962',
    detail:
      'American Express Travel Related Services Company, Inc. collects on behalf of the trust; Bank of New York Mellon serves as trustee; American Express Company consolidates both trusts under GAAP.',
    tag: 'Oversight & GAAP Consolidation',
  },
];

export default function AmexVisualizer() {
  const [activeStep, setActiveStep] = useState(0);
  const [lens, setLens] = useState<'legal' | 'gaap' | 'both'>('both');

  const step = STEPS[activeStep];

  return (
    <div className="space-y-6">
      {/* Interactive 3-Step Flow Inspector */}
      <div className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#d4b06a]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#d4b06a]">
              Interactive Transfer Map (Click Any Party)
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#7b8798]">
            Single-trust certificate structure
          </span>
        </div>

        <div className="grid gap-2 sm:grid-cols-4">
          {STEPS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`relative rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                activeStep === idx
                  ? 'border-[#d4b06a] bg-[#d4b06a]/10'
                  : 'border-white/[0.08] bg-[#07090d]/70 hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] text-[#d4b06a]">0{s.id}</span>
                {idx < 2 && (
                  <ArrowRight className="hidden sm:block h-3.5 w-3.5 text-[#7b8798]" />
                )}
              </div>
              <div className="mt-1.5 text-xs font-semibold text-[#f4f6f9] leading-snug">
                {s.role}
              </div>
              <div className="mt-1 font-mono text-[10.5px] text-[#7b8798] truncate">
                CIK: {s.cik}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#07090d] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#d4b06a]">
              {step.tag}
            </span>
            <span className="font-mono text-[11px] text-[#7b8798]">SEC CIK: {step.cik}</span>
          </div>
          <h3 className="mt-1.5 text-base font-semibold text-[#f4f6f9]">{step.entity}</h3>
          <p className="mt-1 text-sm leading-relaxed text-[#b8c1cf]">{step.detail}</p>
        </div>
      </div>

      {/* Legal Form vs GAAP Accounting Switcher */}
      <div className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-[#d4b06a]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#d4b06a]">
              One Pool, Two Descriptions
            </span>
          </div>
          <div className="inline-flex rounded-lg border border-white/10 bg-[#07090d] p-1">
            {(
              [
                ['both', 'Side by Side'],
                ['legal', 'Legal Sale (424B5)'],
                ['gaap', 'GAAP Balance Sheet (10-K)'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setLens(id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                  lens === id
                    ? 'bg-[#d4b06a] text-[#141008] font-semibold'
                    : 'text-[#b8c1cf] hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={`grid gap-4 ${lens === 'both' ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
          {(lens === 'both' || lens === 'legal') && (
            <div className="rounded-xl border border-white/[0.08] bg-[#07090d] p-4 space-y-3">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                <Building2 className="h-3.5 w-3.5" />
                <span>Prospectus Supplement (Form 424B5, Jul 2025)</span>
              </div>
              <blockquote className="border-l-2 border-[#d4b06a] pl-3 font-serif text-lg italic text-[#f4f6f9]">
                &ldquo;Each transfer of receivables by AENB is treated by AENB as a sale.&rdquo;
              </blockquote>
              <blockquote className="border-l-2 border-white/20 pl-3 font-serif text-base italic text-[#b8c1cf]">
                &ldquo;Pursuant to the purchase agreement, AENB: sold all of its right, title and interest, if any, in the receivables existing in the initial accounts&hellip;&rdquo;
              </blockquote>
              <p className="rounded-lg border border-amber-400/25 bg-amber-400/10 p-3 text-xs leading-relaxed text-amber-200">
                <span className="font-semibold">Prospectus caution:</span> the FDIC or other interested parties &ldquo;could take the position that any of these transfers constitutes only the grant of a security interest under applicable law.&rdquo;
              </p>
            </div>
          )}

          {(lens === 'both' || lens === 'gaap') && (
            <div className="rounded-xl border border-white/[0.08] bg-[#07090d] p-4 space-y-3">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#d4b06a]">
                <Scale className="h-3.5 w-3.5" />
                <span>Parent Form 10-K (FY 2023 GAAP Consolidation)</span>
              </div>
              <blockquote className="border-l-2 border-[#d4b06a] pl-3 font-serif text-lg italic text-[#f4f6f9]">
                &ldquo;The securitized loans and receivables of our Lending Trust and Charge Trust (collectively, the Trusts) are reported as assets and the securities issued by the Trusts are reported as liabilities on our Consolidated Balance Sheets.&rdquo;
              </blockquote>
              <p className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-xs leading-relaxed text-[#b8c1cf]">
                <span className="font-semibold text-[#f4f6f9]">Analyst implication:</span> ABS funding remains on the parent&rsquo;s balance sheet as liabilities for GAAP leverage and funding-mix comparisons, even while structured legally as a without-recourse sale.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
