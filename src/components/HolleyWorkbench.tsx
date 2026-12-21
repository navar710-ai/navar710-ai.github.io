import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  SlidersHorizontal,
  Bot,
  BarChart3,
} from 'lucide-react';

interface RuleEval {
  num: number;
  title: string;
  evidence: string;
  here: string;
  redFlag: string;
}

const RULES: RuleEval[] = [
  {
    num: 1,
    title: 'Rebuild EBITDA before quoting leverage.',
    evidence: 'The non-GAAP reconciliation for at least three years.',
    here: 'Restructuring and notable items recur, so 3.5x becomes 4.1x.',
    redFlag: 'An add-back labeled one-time that appears in two or more years.',
  },
  {
    num: 2,
    title: 'Separate earned cash from windfalls.',
    evidence: 'The cash flow statement, tax paid, and the notes on unusual receipts.',
    here: 'A tariff refund, low cash taxes and a license payment take $47M to $20M.',
    redFlag: 'Free cash flow rises while EBITDA is flat.',
  },
  {
    num: 3,
    title: 'Ask what drove the deleveraging.',
    evidence: 'Net debt and EBITDA at both dates, side by side.',
    here: 'Net debt fell $36M. EBITDA did not grow.',
    redFlag: 'Management credits operations, and the ratio moved on debt alone.',
  },
  {
    num: 4,
    title: 'Stress with the borrower’s own worst year.',
    evidence: 'The longest run of annual EBITDA available, as first reported.',
    here: 'A 32% fall in one year, followed by covenant relief.',
    redFlag: 'The downside case is milder than something that already happened.',
  },
  {
    num: 5,
    title: 'Read when a covenant is tested before reading its level.',
    evidence: 'The covenant section, its trigger, who can amend it, and the cross-default language.',
    here: '5.00x looks protective. It is off below 35% revolver use.',
    redFlag: 'A covenant is counted as protection without its trigger.',
  },
  {
    num: 6,
    title: 'Follow the maturity chain.',
    evidence: 'Every maturity date and every springing condition.',
    here: 'A 2031 revolver can become an August 2028 revolver.',
    redFlag: 'The summary quotes the longest date.',
  },
  {
    num: 7,
    title: 'Add up what the documents allow, not what management plans.',
    evidence: 'The incremental, restricted payment and investment baskets.',
    here: '$170M of new debt and $68M of distributions are possible.',
    redFlag: 'The memo says “management has no plans to” without a limit.',
  },
  {
    num: 8,
    title: 'Check guidance against the quarter it requires.',
    evidence: 'Year-to-date actuals, the guidance range, and last year’s final quarter.',
    here: 'The fourth quarter must grow 10% to 25%.',
    redFlag: 'A model uses the midpoint without this step.',
  },
  {
    num: 9,
    title: 'Name the way it fails.',
    evidence: 'Coverage and leverage in the stress case, next to the maturity date.',
    here: 'Interest is covered at 1.5x. Leverage of 6.1x is the problem.',
    redFlag: 'A single risk score with no mechanism behind it.',
  },
];

const EBITDA_BARS = [
  { label: 'Credit Agreement EBITDA', value: 130.4, lev: '3.50x', color: 'bg-white/25', text: 'text-[#b8c1cf]' },
  { label: 'Company Adjusted EBITDA', value: 123.7, lev: '3.69x', color: 'bg-white/35', text: 'text-[#f4f6f9]' },
  { label: 'My Underwriting EBITDA', value: 111.2, lev: '4.10x', color: 'bg-[#d4b06a]', text: 'text-[#d4b06a]' },
  { label: 'Reported EBITDA (Unadjusted)', value: 88.8, lev: '5.14x', color: 'bg-amber-400/70', text: 'text-amber-300' },
];

const FCF_STEPS = [
  { label: 'Reported FCF (CFO − CapEx)', amount: '$47.2M', delta: '+47.2', width: 100, tone: 'bg-white/30 text-[#f4f6f9]' },
  { label: 'Less: One-time 2026 IEEPA tariff refund', amount: '($11.1M)', delta: '-11.1', width: 23.5, tone: 'bg-rose-400/75 text-rose-300' },
  { label: 'Less: License payments (booked investing)', amount: '($7.1M)', delta: '-7.1', width: 15.0, tone: 'bg-rose-400/75 text-rose-300' },
  { label: 'Less: Cash taxes normalized to 2025 ($10.4M)', amount: '($9.0M)', delta: '-9.0', width: 19.1, tone: 'bg-rose-400/75 text-rose-300' },
  { label: 'Underwriting Free Cash Flow', amount: '$20.0M', delta: '20.0', width: 42.4, tone: 'bg-[#d4b06a] text-[#d4b06a]' },
];

export function BridgeCharts() {
  const [tab, setTab] = useState<'ebitda' | 'fcf'>('ebitda');

  return (
    <div className="surface-card rounded-2xl p-5 sm:p-6 mb-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-[#d4b06a]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#d4b06a]">
            Interactive Filing Bridge
          </span>
        </div>
        <div className="inline-flex rounded-lg border border-white/10 bg-[#07090d] p-1">
          <button
            type="button"
            onClick={() => setTab('ebitda')}
            className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
              tab === 'ebitda'
                ? 'bg-[#d4b06a] text-[#141008] font-semibold'
                : 'text-[#b8c1cf] hover:text-white'
            }`}
          >
            EBITDA &amp; Leverage (3.50x → 4.10x)
          </button>
          <button
            type="button"
            onClick={() => setTab('fcf')}
            className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
              tab === 'fcf'
                ? 'bg-[#d4b06a] text-[#141008] font-semibold'
                : 'text-[#b8c1cf] hover:text-white'
            }`}
          >
            FCF Normalization ($47.2M → $20.0M)
          </button>
        </div>
      </div>

      {tab === 'ebitda' ? (
        <div className="space-y-3.5">
          {EBITDA_BARS.map((b) => (
            <div key={b.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#f4f6f9]">{b.label}</span>
                <span className={`font-mono tabular font-semibold ${b.text}`}>
                  ${b.value.toFixed(1)}M · {b.lev} Net
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className={`h-full rounded-full ${b.color}`}
                  style={{ width: `${(b.value / 135) * 100}%` }}
                />
              </div>
            </div>
          ))}
          <p className="pt-1 font-mono text-[11px] text-[#7b8798]">
            Net debt = $456.3M at Sept 27, 2026. Underwriting strips $5.2M restructuring + $7.2M notable items; retains $28.6M brand-sale loss exclusion.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {FCF_STEPS.map((s) => (
            <div key={s.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs gap-3">
                <span className="font-medium text-[#f4f6f9]">{s.label}</span>
                <span className={`font-mono tabular font-semibold shrink-0 ${s.tone.split(' ')[1]}`}>
                  {s.amount}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className={`h-full rounded-full ${s.tone.split(' ')[0]}`}
                  style={{ width: `${s.width}%` }}
                />
              </div>
            </div>
          ))}
          <p className="pt-1 font-mono text-[11px] text-[#7b8798]">
            Normalized FCF of $20.0M is ~4% of total debt ($506.2M) per year — debt retires via refinancing, not amortization.
          </p>
        </div>
      )}
    </div>
  );
}

export function StressWorkbench() {
  const [decline, setDecline] = useState(25);
  const [revolverAbove35, setRevolverAbove35] = useState(false);
  const [exitMultiple, setExitMultiple] = useState(5.0);

  const d = decline / 100;
  const uwEbitda = 111.212 * (1 - d);
  const agmtEbitda = 130.361 * (1 - d);
  const netLev = 456.318 / uwEbitda;
  const agmtLev = 456.318 / agmtEbitda;
  const coverage = (uwEbitda - 17.302) / 39.084;

  // Enterprise value at distressed multiple vs total debt ($501.076M TL + $125M fully drawn RCF + $5.023M other = $631.1M)
  const ev = uwEbitda * exitMultiple;
  const totalDistressedDebt = 501.076 + 125.0 + 5.023;
  const recoveryPct = Math.min(100, (ev / totalDistressedDebt) * 100);

  const proposedTripped = netLev > 5.75;
  const currentAbove5 = agmtLev > 5.0;

  return (
    <div className="surface-card rounded-2xl p-5 sm:p-6 my-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#d4b06a]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#d4b06a]">
            Live Downside &amp; Recovery Workbench
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'Base (0%)', val: 0 },
            { label: 'Mild (-15%)', val: 15 },
            { label: '2022 Repeat (-32%)', val: 32 },
          ].map((p) => (
            <button
              key={p.val}
              type="button"
              onClick={() => setDecline(p.val)}
              className={`rounded-full px-2.5 py-1 font-mono text-[11px] cursor-pointer transition-colors ${
                decline === p.val
                  ? 'bg-[#d4b06a] text-[#141008] font-semibold'
                  : 'border border-white/10 bg-white/[0.03] text-[#b8c1cf] hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="grid gap-5 md:grid-cols-3 mb-6">
        <div className="rounded-xl border border-white/[0.07] bg-[#07090d]/70 p-3.5">
          <div className="flex items-center justify-between text-xs mb-2">
            <label htmlFor="wb-dec" className="font-mono text-[11px] uppercase text-[#7b8798]">
              EBITDA Decline
            </label>
            <span className="font-mono font-semibold text-[#d4b06a] tabular">−{decline}%</span>
          </div>
          <input
            id="wb-dec"
            type="range"
            min={0}
            max={50}
            value={decline}
            onChange={(e) => setDecline(Number(e.target.value))}
            className="w-full cursor-pointer"
          />
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#07090d]/70 p-3.5">
          <div className="flex items-center justify-between text-xs mb-2">
            <label htmlFor="wb-mult" className="font-mono text-[11px] uppercase text-[#7b8798]">
              Exit Multiple (Assumed)
            </label>
            <span className="font-mono font-semibold text-[#f4f6f9] tabular">
              {exitMultiple.toFixed(1)}x
            </span>
          </div>
          <input
            id="wb-mult"
            type="range"
            min={4.0}
            max={6.0}
            step={0.5}
            value={exitMultiple}
            onChange={(e) => setExitMultiple(Number(e.target.value))}
            className="w-full cursor-pointer"
          />
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#07090d]/70 p-3.5 flex flex-col justify-between">
          <span className="font-mono text-[11px] uppercase text-[#7b8798]">
            Quarter-End Revolver Draw
          </span>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setRevolverAbove35(false)}
              className={`rounded-md py-1.5 font-mono text-[11px] cursor-pointer transition-colors ${
                !revolverAbove35
                  ? 'bg-white/15 text-white font-semibold'
                  : 'bg-white/[0.03] text-[#7b8798] hover:text-white'
              }`}
            >
              ≤35% (Off)
            </button>
            <button
              type="button"
              onClick={() => setRevolverAbove35(true)}
              className={`rounded-md py-1.5 font-mono text-[11px] cursor-pointer transition-colors ${
                revolverAbove35
                  ? 'bg-[#d4b06a] text-[#141008] font-semibold'
                  : 'bg-white/[0.03] text-[#7b8798] hover:text-white'
              }`}
            >
              &gt;35% (Tested)
            </button>
          </div>
        </div>
      </div>

      {/* Live Outputs */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-xl border border-white/[0.07] bg-[#07090d] p-3">
          <div className="font-mono text-[10px] uppercase text-[#7b8798]">UW EBITDA</div>
          <div className="mt-1 font-mono text-lg font-semibold text-[#f4f6f9] tabular">
            ${uwEbitda.toFixed(1)}M
          </div>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-[#07090d] p-3">
          <div className="font-mono text-[10px] uppercase text-[#7b8798]">Net Leverage</div>
          <div
            className={`mt-1 font-mono text-lg font-semibold tabular ${
              proposedTripped ? 'text-rose-300' : 'text-[#d4b06a]'
            }`}
          >
            {netLev.toFixed(2)}x
          </div>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-[#07090d] p-3">
          <div className="font-mono text-[10px] uppercase text-[#7b8798]">(EBITDA−CapEx)/Int</div>
          <div
            className={`mt-1 font-mono text-lg font-semibold tabular ${
              coverage < 1.25 ? 'text-amber-300' : 'text-emerald-300'
            }`}
          >
            {coverage.toFixed(2)}x
          </div>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-[#07090d] p-3">
          <div className="font-mono text-[10px] uppercase text-[#7b8798]">Agmt Leverage</div>
          <div className="mt-1 font-mono text-lg font-semibold text-[#b8c1cf] tabular">
            {agmtLev.toFixed(2)}x
          </div>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-[#07090d] p-3 col-span-2 sm:col-span-1">
          <div className="font-mono text-[10px] uppercase text-[#7b8798]">Implied 1L Recovery</div>
          <div className="mt-1 font-mono text-lg font-semibold text-[#d4b06a] tabular">
            {recoveryPct.toFixed(0)}¢ / $1
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <div
          className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs ${
            proposedTripped
              ? 'border-rose-400/30 bg-rose-400/10 text-rose-200'
              : 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
          }`}
        >
          {proposedTripped ? (
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-300 mt-0.5" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300 mt-0.5" />
          )}
          <div>
            <span className="font-semibold">Proposed 5.75x Quarterly Covenant: </span>
            {proposedTripped
              ? `Tripped at ${netLev.toFixed(2)}x — gives term lenders early warning before maturity.`
              : `Holds at ${netLev.toFixed(2)}x (trips past a 29% EBITDA fall).`}
          </div>
        </div>

        <div
          className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs ${
            currentAbove5 && !revolverAbove35
              ? 'border-amber-400/30 bg-amber-400/10 text-amber-200'
              : currentAbove5 && revolverAbove35
              ? 'border-rose-400/30 bg-rose-400/10 text-rose-200'
              : 'border-white/10 bg-white/[0.03] text-[#b8c1cf]'
          }`}
        >
          <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">Current 5.00x Agreement Covenant: </span>
            {!currentAbove5
              ? `Within 5.00x (${agmtLev.toFixed(2)}x).`
              : revolverAbove35
              ? `Breached at ${agmtLev.toFixed(2)}x — triggers revolving lender remedies only unless RCF terminates/accelerates.`
              : `Above 5.00x (${agmtLev.toFixed(2)}x), yet SWITCHED OFF because revolver draw is ≤35%.`}
          </div>
        </div>
      </div>
    </div>
  );
}

interface SimState {
  pressReleaseOnly: boolean;
  quarterlyCovenant: boolean;
  topCustomerCut: boolean;
  zeroAddbacks: boolean;
  recastConflict: boolean;
  untraceableAddback: boolean;
}

const PRESETS: Array<{ label: string; state: SimState }> = [
  {
    label: 'Actual Holley Case',
    state: {
      pressReleaseOnly: false,
      quarterlyCovenant: false,
      topCustomerCut: false,
      zeroAddbacks: false,
      recastConflict: true,
      untraceableAddback: false,
    },
  },
  {
    label: 'Test 1: Press Release Only',
    state: {
      pressReleaseOnly: true,
      quarterlyCovenant: false,
      topCustomerCut: false,
      zeroAddbacks: false,
      recastConflict: false,
      untraceableAddback: false,
    },
  },
  {
    label: 'Test 2: Quarterly Test, Open Baskets',
    state: {
      pressReleaseOnly: false,
      quarterlyCovenant: true,
      topCustomerCut: false,
      zeroAddbacks: false,
      recastConflict: false,
      untraceableAddback: false,
    },
  },
  {
    label: 'Test 3: Top Distributor Notice (22%)',
    state: {
      pressReleaseOnly: false,
      quarterlyCovenant: true,
      topCustomerCut: true,
      zeroAddbacks: false,
      recastConflict: false,
      untraceableAddback: false,
    },
  },
  {
    label: 'Test 4: Zero Add-Backs (2 Yrs)',
    state: {
      pressReleaseOnly: false,
      quarterlyCovenant: true,
      topCustomerCut: false,
      zeroAddbacks: true,
      recastConflict: false,
      untraceableAddback: false,
    },
  },
];

export function AgentRubricSimulator() {
  const [sim, setSim] = useState<SimState>(PRESETS[0].state);

  const toggle = (k: keyof SimState) => setSim((prev) => ({ ...prev, [k]: !prev[k] }));

  // Deterministic evaluation matching the 9 rules & sensitivity cases verbatim
  let decisionTitle = 'Approve $475M refinancing ONLY on tighter terms; decline current terms.';
  let decisionTone = 'border-[#d4b06a]/45 bg-[#d4b06a]/10 text-[#f4f6f9]';
  let decisionReason =
    'Rebuilt EBITDA is $111.2M (4.10x net), normalized FCF is $20.0M (~4% of debt), and the current springing covenant + $170M/$68M baskets leave term lenders exposed in a 2022-scale downturn.';

  if (sim.pressReleaseOnly) {
    decisionTitle = 'STOP — Request non-GAAP reconciliation & 10-Q/10-K before quoting leverage.';
    decisionTone = 'border-amber-400/40 bg-amber-400/10 text-amber-100';
    decisionReason =
      'Rule 1 blocks quoting the 3.50x press-release figure alone. The agent must pull at least three years of non-GAAP reconciliations first.';
  } else if (sim.untraceableAddback) {
    decisionTitle = 'ESCALATE TO HUMAN — Add-back cannot be traced to a verified filing.';
    decisionTone = 'border-rose-400/40 bg-rose-400/10 text-rose-100';
    decisionReason =
      'Human-handoff rule triggered: any add-back not traceable to a filing or covenant term not opened stops automated approval.';
  } else if (sim.topCustomerCut) {
    decisionTitle = 'DECLINE / HALT — Top distribution partner (22% of 2025 sales) is cutting orders.';
    decisionTone = 'border-rose-400/40 bg-rose-400/10 text-rose-100';
    decisionReason =
      'Walk-away condition triggered. Do not average customer loss into base-case EBITDA; halt until lost sales and margin impact are sized.';
  } else if (sim.quarterlyCovenant && sim.zeroAddbacks) {
    decisionTitle = 'Approve on tighter baskets — Accept company Adjusted EBITDA ($123.7M / 3.69x).';
    decisionTone = 'border-emerald-400/40 bg-emerald-400/10 text-emerald-100';
    decisionReason =
      'Rule 1 treatment updates because restructuring and notable items were zero for two years; Rule 7 still requires cutting the $170M incremental and $68M distribution baskets.';
  } else if (sim.quarterlyCovenant) {
    decisionTitle = 'Still require tighter terms — Covenant is quarterly, but debt & cash baskets remain open.';
    decisionTone = 'border-[#d4b06a]/45 bg-[#d4b06a]/10 text-[#f4f6f9]';
    decisionReason =
      'Rule 5 passes on testing cadence, yet Rule 1 (4.10x UW leverage), Rule 6 (springing revolver maturity), and Rule 7 ($170M free incremental + $68M RP basket) still require document fixes.';
  }

  const ruleStatuses = RULES.map((r) => {
    let status: 'PASS' | 'FLAG' | 'ESCALATE' = 'PASS';
    let note = r.here;
    if (r.num === 1) {
      if (sim.pressReleaseOnly) {
        status = 'ESCALATE';
        note = 'Missing non-GAAP reconciliation — cannot verify 3.50x.';
      } else if (sim.untraceableAddback) {
        status = 'ESCALATE';
        note = 'Untraceable add-back detected — hand to human analyst.';
      } else if (sim.zeroAddbacks) {
        status = 'PASS';
        note = 'Add-backs zero for 2 years — accept company Adjusted EBITDA and log change.';
      } else {
        status = 'FLAG';
        note = 'Recurring restructuring & notable items stripped: 3.50x → 4.10x.';
      }
    } else if (r.num === 4) {
      if (sim.recastConflict) {
        status = 'FLAG';
        note = '2022 EBITDA differs across filings ($114.7M vs. recast $109.2M) — report both, explain choice.';
      }
      if (sim.topCustomerCut) {
        status = 'ESCALATE';
        note = '22% distribution partner cut exceeds historical stress assumptions.';
      }
    } else if (r.num === 5) {
      status = sim.quarterlyCovenant ? 'PASS' : 'FLAG';
      note = sim.quarterlyCovenant
        ? 'Tested every quarter (no 35% springing loophole).'
        : '5.00x covenant is switched off at ≤35% revolver use.';
    } else if (r.num === 6) {
      status = 'FLAG';
      note = '2031 revolver springs to Aug 2028 if Nov 2028 term loan stays outstanding.';
    } else if (r.num === 7) {
      status = 'FLAG';
      note = '$170M free incremental + $68M RP basket remain open regardless of testing cadence.';
    } else if (r.num === 8 && sim.topCustomerCut) {
      status = 'ESCALATE';
      note = 'Guidance invalid while 22% distribution customer is cutting orders.';
    } else if (r.num === 2) {
      status = 'FLAG';
      note = '$47.2M FCF normalizes to $20.0M after tariff refund, license & tax timing.';
    } else if (r.num === 3) {
      status = 'FLAG';
      note = 'Deleveraging driven by $36M net debt paydown; 9M EBITDA flat ($90.5M vs $90.8M).';
    } else if (r.num === 9) {
      status = 'FLAG';
      note = 'Failure mode is refinancing at 6.1x net leverage, not coupon default (1.5x cover).';
    }
    return { ...r, status, note };
  });

  return (
    <div className="surface-card rounded-2xl p-5 sm:p-6 my-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-[#d4b06a]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#d4b06a]">
            Interactive Agent Rubric Simulator
          </span>
        </div>
        <span className="font-mono text-[10.5px] text-[#7b8798]">
          Deterministic simulation of the 9 rules below
        </span>
      </div>

      {/* Preset Test Scenarios */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {PRESETS.map((p) => {
          const isMatch = (Object.keys(p.state) as Array<keyof SimState>).every(
            (k) => sim[k] === p.state[k]
          );
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => setSim(p.state)}
              className={`rounded-full px-3 py-1 text-xs transition-colors cursor-pointer ${
                isMatch
                  ? 'bg-[#d4b06a] text-[#141008] font-semibold'
                  : 'border border-white/10 bg-white/[0.03] text-[#b8c1cf] hover:border-[#d4b06a]/50 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Case Fact Toggles */}
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 mb-5">
        {(
          [
            ['pressReleaseOnly', 'Only 3.50x press release provided'],
            ['quarterlyCovenant', 'Covenant tested every quarter'],
            ['topCustomerCut', 'Largest partner (22% sales) gives notice'],
            ['zeroAddbacks', 'Restructuring & notable items = $0 (2 yrs)'],
            ['recastConflict', 'Two filings show conflicting 2022 EBITDA'],
            ['untraceableAddback', 'Add-back cannot be traced to a filing'],
          ] as const
        ).map(([key, label]) => (
          <label
            key={key}
            className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#07090d]/70 px-3 py-2.5 text-xs text-[#b8c1cf] cursor-pointer hover:border-white/20"
          >
            <input
              type="checkbox"
              checked={sim[key]}
              onChange={() => toggle(key)}
              className="h-4 w-4 accent-[#d4b06a]"
            />
            <span>{label}</span>
          </label>
        ))}
      </div>

      {/* Simulated Call */}
      <div className={`rounded-xl border p-4 mb-5 ${decisionTone}`}>
        <div className="font-mono text-[10.5px] uppercase tracking-wider opacity-80">
          Simulated Agent Call
        </div>
        <div className="mt-1 text-base font-semibold">{decisionTitle}</div>
        <p className="mt-1.5 text-xs leading-relaxed opacity-90">{decisionReason}</p>
      </div>

      {/* 9-Rule Trace */}
      <div className="grid gap-2 sm:grid-cols-3">
        {ruleStatuses.map((r) => (
          <div
            key={r.num}
            className="rounded-xl border border-white/[0.07] bg-[#07090d]/80 p-3 text-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#7b8798]">Rule {r.num}</span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                  r.status === 'ESCALATE'
                    ? 'bg-rose-400/20 text-rose-300'
                    : r.status === 'FLAG'
                    ? 'bg-amber-400/20 text-amber-300'
                    : 'bg-emerald-400/20 text-emerald-300'
                }`}
              >
                {r.status}
              </span>
            </div>
            <div className="mt-1 font-medium text-[#f4f6f9] leading-snug">{r.title}</div>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#7b8798]">{r.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
