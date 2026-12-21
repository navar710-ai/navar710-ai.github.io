import { useState } from 'react';
import { Filter, Layers, CheckCircle2 } from 'lucide-react';

const STEPS = [
  {
    num: 1,
    title: 'Capture the record first.',
    detail:
      'Every document is copied into a dated source file, summarized, and logged before analysis begins. The record is organized once and reused across forums.',
  },
  {
    num: 2,
    title: 'Authority before argument.',
    detail:
      'Each claim is tied to a specific statute, regulation, or court rule and graded on a 1–10 risk scale. Fringe or discredited theories are scored “academic only” and never filed — credibility with courts, arbitrators, and opposing counsel is treated as an asset to protect.',
  },
  {
    num: 3,
    title: 'Build the paper trail by escalation.',
    detail:
      'Written dispute → regulator complaint → formal demand letter → forum. Each step is sent by traceable mail or portal so that notice, delivery, and the counterparty’s response are provable.',
  },
  {
    num: 4,
    title: 'Choose the forum on economics and rules.',
    detail:
      'Small claims where the claim fits and speed matters; arbitration where the contract requires it; administrative review for citations; defense posture in state court where the other side files first.',
  },
  {
    num: 5,
    title: 'Prepare to try the case.',
    detail:
      'Exhibits are assembled before the evidence-exchange deadline and the theory is narrowed to the strongest claims. Preparation, not volume, is what moves the other side.',
  },
  {
    num: 6,
    title: 'Settle from strength, stay professional.',
    detail:
      'Communications with opposing counsel remain courteous and precise. Settlements are papered with enforceable terms — for example, court-stamped stipulations — rather than handshakes.',
  },
  {
    num: 7,
    title: 'Close the matter properly.',
    detail:
      'Court dockets or arbitration records are checked to confirm the actual disposition, payments and corrective actions are verified as performed, and the record is archived intact.',
  },
];

const MATTERS = [
  {
    id: 1,
    cat: 'credit',
    type: 'Credit reporting dispute vs. a national consumer reporting agency',
    forum: 'California small claims (San Diego Superior Court)',
    basis: 'FCRA — duty to reinvestigate disputed information',
    outcome:
      'Settled by mediation on the day of trial; stipulation filed and stamped by the court; performance completed and verified.',
  },
  {
    id: 2,
    cat: 'credit',
    type: 'Credit reporting dispute vs. a second national consumer reporting agency',
    forum: 'AAA consumer arbitration',
    basis: 'FCRA',
    outcome:
      'Settled before the merits hearing; AAA closed the case as settled. Terms confidential.',
  },
  {
    id: 3,
    cat: 'collections',
    type: 'Debt buyer / servicer collection and credit-reporting conduct',
    forum: 'California small claims (San Diego Superior Court)',
    basis: 'FDCPA; FCRA',
    outcome:
      'Settled before trial; case dismissed; accounts released and the tradelines removed from all three bureaus.',
  },
  {
    id: 4,
    cat: 'housing',
    type: 'Residential eviction (unlawful detainer) — defense',
    forum: 'Los Angeles Superior Court',
    basis: 'Tender of rent; habitability; rent-stabilization notice requirements',
    outcome:
      'Plaintiff dismissed the action before the jury trial. Tenancy continued without a refiling.',
  },
  {
    id: 5,
    cat: 'housing',
    type: 'Municipal vehicle-registration citation',
    forum: 'Administrative initial review (City)',
    basis: 'California Vehicle Code — correctable-violation reduction',
    outcome:
      'Penalty reduced to the statutory correctable amount; the escalated penalty never attached.',
  },
];

export default function ProSeExplorer() {
  const [stepIdx, setStepIdx] = useState(0);
  const [cat, setCat] = useState<'all' | 'credit' | 'collections' | 'housing'>('all');

  const filtered = MATTERS.filter((m) => cat === 'all' || m.cat === cat);
  const cur = STEPS[stepIdx];

  return (
    <div className="space-y-6">
      {/* Interactive 7-Step Method Explorer */}
      <div className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#d4b06a]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#d4b06a]">
              7-Step Operating Method (Interactive)
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#7b8798]">
            Step {cur.num} of 7
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {STEPS.map((s, idx) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`min-h-[34px] rounded-lg px-3 py-1 font-mono text-xs transition-colors cursor-pointer ${
                stepIdx === idx
                  ? 'bg-[#d4b06a] text-[#141008] font-semibold'
                  : 'border border-white/10 bg-[#07090d] text-[#b8c1cf] hover:text-white'
              }`}
            >
              0{s.num}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#07090d] p-4">
          <div className="font-mono text-[11px] text-[#d4b06a]">Step 0{cur.num}</div>
          <h3 className="mt-1 text-base font-semibold text-[#f4f6f9]">{cur.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#b8c1cf]">{cur.detail}</p>
        </div>
      </div>

      {/* Filterable Matters Matrix */}
      <div className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#d4b06a]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#d4b06a]">
              Concluded Matters Matrix ({filtered.length} shown)
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', 'All (5)'],
                ['credit', 'Credit Bureaus'],
                ['collections', 'Debt Collector'],
                ['housing', 'Housing & Citation'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setCat(k)}
                className={`rounded-full px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                  cat === k
                    ? 'bg-[#d4b06a] text-[#141008] font-semibold'
                    : 'border border-white/10 bg-[#07090d] text-[#b8c1cf] hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {filtered.map((m) => (
            <div
              key={m.id}
              className="rounded-xl border border-white/[0.08] bg-[#07090d] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[#d4b06a]">#{m.id}</span>
                  <span className="text-sm font-semibold text-[#f4f6f9]">{m.type}</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10.5px] text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Favorable
                </span>
              </div>
              <div className="mt-2 grid gap-2 text-xs text-[#b8c1cf] sm:grid-cols-3">
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#7b8798] block">
                    Forum
                  </span>
                  {m.forum}
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#7b8798] block">
                    Legal Basis
                  </span>
                  {m.basis}
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#7b8798] block">
                    Outcome
                  </span>
                  {m.outcome}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
